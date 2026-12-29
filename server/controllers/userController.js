import crypto from "crypto";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import Razorpay from "razorpay";
import userModel from "../models/userModel.js";
import transactionModel from "../models/transactionModel.js";
import { CREDIT_PLANS, isDemoModeEnabled } from "../config/constants.js";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const getRazorpayInstance = () => {
  const keyId = process.env.RAZORPAY_KEY_ID;
  const keySecret = process.env.RAZORPAY_KEY_SECRET;

  if (!keyId || !keySecret) {
    return null;
  }

  return new Razorpay({
    key_id: keyId,
    key_secret: keySecret,
  });
};

const signToken = (userId) => {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new Error("JWT_SECRET is not configured in server/.env");
  }
  return jwt.sign({ id: userId }, secret, { expiresIn: "7d" });
};

export const registerUser = async (req, res, next) => {
  try {
    const name = String(req.body.name || "").trim();
    const email = String(req.body.email || "").trim().toLowerCase();
    const password = String(req.body.password || "");

    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "Name, email, and password are required.",
      });
    }

    if (name.length < 2) {
      return res.status(400).json({
        success: false,
        message: "Name must be at least 2 characters long.",
      });
    }

    if (!EMAIL_REGEX.test(email)) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid email address.",
      });
    }

    if (password.length < 6) {
      return res.status(400).json({
        success: false,
        message: "Password must be at least 6 characters long.",
      });
    }

    const existingUser = await userModel.findOne({ email });
    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: "An account with this email already exists.",
      });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const user = await userModel.create({
      name,
      email,
      password: hashedPassword,
    });

    const token = signToken(user._id);

    return res.status(201).json({
      success: true,
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
      credits: user.creditBalance,
    });
  } catch (error) {
    next(error);
  }
};

export const loginUser = async (req, res, next) => {
  try {
    const email = String(req.body.email || "").trim().toLowerCase();
    const password = String(req.body.password || "");

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required.",
      });
    }

    const user = await userModel.findOne({ email });
    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password.",
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password.",
      });
    }

    const token = signToken(user._id);

    return res.json({
      success: true,
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
      credits: user.creditBalance,
    });
  } catch (error) {
    next(error);
  }
};

export const userCredits = async (req, res, next) => {
  try {
    const user = await userModel.findById(req.userId).select("-password");

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found.",
      });
    }

    const transactions = await transactionModel
      .find({ userId: req.userId })
      .sort({ createdAt: -1 })
      .limit(10)
      .lean();

    return res.json({
      success: true,
      credits: user.creditBalance,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
      transactions,
      demoPayments: !getRazorpayInstance() && isDemoModeEnabled(),
    });
  } catch (error) {
    next(error);
  }
};

export const getPlans = (req, res) => {
  return res.json({
    success: true,
    plans: Object.values(CREDIT_PLANS),
    demoPayments: !getRazorpayInstance() && isDemoModeEnabled(),
  });
};

export const paymentRazorpay = async (req, res, next) => {
  try {
    const { planId } = req.body;
    const userId = req.userId;

    const user = await userModel.findById(userId);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found.",
      });
    }

    const selectedPlan = CREDIT_PLANS[planId];
    if (!selectedPlan) {
      return res.status(400).json({
        success: false,
        message: "Invalid plan selected.",
      });
    }

    const razorpayInstance = getRazorpayInstance();

    // Graceful demo checkout when Razorpay keys are not configured
    if (!razorpayInstance) {
      if (!isDemoModeEnabled()) {
        return res.status(503).json({
          success: false,
          message: "Payment gateway is not configured on the server.",
        });
      }

      const demoTransaction = await transactionModel.create({
        userId,
        plan: selectedPlan.id,
        amount: selectedPlan.price,
        credits: selectedPlan.credits,
        payment: false,
        provider: "demo",
        razorpayOrderId: `demo_order_${Date.now()}`,
        date: Date.now(),
      });

      return res.json({
        success: true,
        demoMode: true,
        order: {
          id: demoTransaction.razorpayOrderId,
          amount: selectedPlan.price * 100,
          currency: process.env.CURRENCY || "USD",
          receipt: String(demoTransaction._id),
        },
        transactionId: String(demoTransaction._id),
        message: "Demo checkout order created (no Razorpay keys configured).",
      });
    }

    const transaction = await transactionModel.create({
      userId,
      plan: selectedPlan.id,
      amount: selectedPlan.price,
      credits: selectedPlan.credits,
      payment: false,
      provider: "razorpay",
      date: Date.now(),
    });

    const options = {
      amount: selectedPlan.price * 100,
      currency: process.env.CURRENCY || "USD",
      receipt: String(transaction._id),
    };

    const order = await razorpayInstance.orders.create(options);
    transaction.razorpayOrderId = order.id;
    await transaction.save();

    return res.json({
      success: true,
      demoMode: false,
      order,
      transactionId: String(transaction._id),
    });
  } catch (error) {
    next(error);
  }
};

export const verifyRazorpay = async (req, res, next) => {
  try {
    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
      transactionId,
    } = req.body;

    let transaction = null;
    if (transactionId) {
      transaction = await transactionModel.findOne({
        _id: transactionId,
        userId: req.userId,
      });
    } else if (razorpay_order_id) {
      transaction = await transactionModel.findOne({
        razorpayOrderId: razorpay_order_id,
        userId: req.userId,
      });
    }

    if (!transaction) {
      return res.status(404).json({
        success: false,
        message: "Transaction not found.",
      });
    }

    if (transaction.payment) {
      return res.status(400).json({
        success: false,
        message: "Payment already verified and credits added.",
      });
    }

    if (transaction.provider === "demo") {
      if (!isDemoModeEnabled()) {
        return res.status(403).json({
          success: false,
          message: "Demo payment mode is disabled.",
        });
      }
    } else {
      const keySecret = process.env.RAZORPAY_KEY_SECRET;
      if (!keySecret) {
        return res.status(503).json({
          success: false,
          message: "Payment verification secret is missing.",
        });
      }

      if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
        return res.status(400).json({
          success: false,
          message: "Missing Razorpay payment verification parameters.",
        });
      }

      if (
        !transaction.razorpayOrderId ||
        transaction.razorpayOrderId !== razorpay_order_id
      ) {
        return res.status(400).json({
          success: false,
          message: "Order ID does not match this transaction.",
        });
      }

      const expectedSignature = crypto
        .createHmac("sha256", keySecret)
        .update(`${razorpay_order_id}|${razorpay_payment_id}`)
        .digest("hex");

      const signaturesMatch =
        expectedSignature.length === razorpay_signature.length &&
        crypto.timingSafeEqual(
          Buffer.from(expectedSignature, "utf8"),
          Buffer.from(razorpay_signature, "utf8")
        );

      if (!signaturesMatch) {
        return res.status(400).json({
          success: false,
          message: "Payment signature verification failed.",
        });
      }
    }

    // Atomically mark paid so duplicate requests cannot double-credit
    const finalizedTx = await transactionModel.findOneAndUpdate(
      { _id: transaction._id, payment: false },
      {
        $set: {
          payment: true,
          razorpayPaymentId: razorpay_payment_id || `demo_pay_${Date.now()}`,
        },
      },
      { new: true }
    );

    if (!finalizedTx) {
      return res.status(400).json({
        success: false,
        message: "Payment was already processed.",
      });
    }

    const updatedUser = await userModel.findByIdAndUpdate(
      req.userId,
      { $inc: { creditBalance: finalizedTx.credits } },
      { new: true }
    );

    return res.json({
      success: true,
      message: `${finalizedTx.credits} credits added successfully!`,
      creditBalance: updatedUser?.creditBalance ?? 0,
      demoMode: finalizedTx.provider === "demo",
    });
  } catch (error) {
    next(error);
  }
};
