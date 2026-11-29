import { ROLE_ADMIN } from "../constants/roles.js";
import orderModel from "../models/Order.model.js";
import userModel from "../models/User.model.js";
import {
  ORDER_STATUS_CANCELLED,
  ORDER_STATUS_CONFIRMED,
  ORDER_STATUS_PENDING,
} from "../constants/orderStatus.js";
import Payment from "../models/Payment.js";
import crypto from "crypto";
import mongoose from "mongoose";
import { payViaKhalti, payViaStripe } from "../utils/payment.js";

//!Create  orders service
const createOrders = async (data, userData) => {
  const user = await userModel.findById(userData.id);
  if (!user) {
    throw {
      Error: "User not found",
    };
  }

  const orderNumber = crypto.randomUUID();

  const shippingAddress = data?.shippingAddress || user.address;

  const order = await orderModel.create({
    ...data,
    orderNumber,
    shippingAddress,
    user: userData.id,
  });

  return order;
};

//!Get all orders service
const getAllOrders = async () => {
  return await orderModel.aggregate([
    {
      $lookup: {
        from: "users",
        localField: "user",
        foreignField: "_id",
        as: "user",
      },
    },
    {
      $unwind: "$user",
    },
    {
      $lookup: {
        from: "products",
        localField: "orderItems.product",
        foreignField: "_id",
        as: "orderItems",
      },
    },
    {
      $match: {},
    },
    {
      $project: {
        orderNumber: 1,
        status: 1,
        shippingAddress: 1,
        payment: 1,
        totalPrice: 1,
        "user._id": 1,
        "user.name": 1,
        "user.email": 1,
        "user.phone": 1,
        orderItems: {
          $map: {
            input: "$orderItems",
            as: "item",
            in: {
              _id: "$$item._id",
              name: "$$item.name",
              brand: "$$item.brand",
              category: "$$item.category",
              price: "$$item.price",
              imageUrls: "$$item.imageUrls",
            },
          },
        },
        createdAt: 1,
      },
    },
  ]);
};
//!Get all orders By user service
const getAllOrdersByUser = async (userId) => {
  const orders = await orderModel
    .find({ user: userId })
    .populate("user", "name email phone")
    .populate("orderItems.product", "name brand category price imageUrls");
  console.log(orders);
  if (!orders) {
    throw {
      statusCode: 404,
      message: "Order Not Found ",
    };
  }
  return orders;
};
//!Get  orders By Id service
const getOrderById = async (id, user) => {
  const order = await orderModel
    .findById(id)
    .populate("user", "name email phone")
    .populate("orderItems.product", "name brand category price imageUrls")
    .populate("payment", "transactionId amount method status");

  if (!order) {
    throw {
      statusCode: 404,
      message: "Order Not Found ",
    };
  }

  if (
    order.user._id.toString() !== user.id &&
    !user.roles.includes(ROLE_ADMIN)
  ) {
    throw {
      statusCode: 403,
      message: "Access Denied",
    };
  }

  return order;
};

//? get orders by merchant
const getOrdersByMerchant = async (merchantId) => {
  return await orderModel.aggregate([
    {
      $lookup: {
        from: "users",
        localField: "user",
        foreignField: "_id",
        as: "user",
      },
    },
    {
      $unwind: "$user",
    },
    {
      $lookup: {
        from: "products",
        localField: "orderItems.product",
        foreignField: "_id",
        as: "orderItems",
      },
    },
    {
      $match: {
        "orderItems.createdBy": new mongoose.Types.ObjectId(merchantId),
      },
    },
    {
      $project: {
        orderNumber: 1,
        status: 1,
        shippingAddress: 1,
        payment: 1,
        totalPrice: 1,
        "user._id": 1,
        "user.name": 1,
        "user.email": 1,
        "user.phone": 1,
        orderItems: {
          $map: {
            input: "$orderItems",
            as: "item",
            in: {
              _id: "$$item._id",
              name: "$$item.name",
              brand: "$$item.brand",
              category: "$$item.category",
              price: "$$item.price",
              imageUrls: "$$item.imageUrls",
            },
          },
        },
        createdAt: 1,
      },
    },
  ]);
};

//!Update order Status Service
const updateOrderStatus = async (id, data) => {
  return await orderModel.findByIdAndUpdate(
    id,
    { status: data.status },
    { new: true },
  );
};
//!Delete  orders service
const deleteOrders = async (id) => {
  await orderModel.findByIdAndDelete(id);

  return { message: "Order Deleted" };
};

//! Cancel order service
const cancelOrder = async (id, user) => {
  const order = await getOrderById(id, user);

  if (order.status !== ORDER_STATUS_PENDING) {
    throw {
      message: "Order Cannot be cancelled",
    };
  }
  return await orderModel.findByIdAndUpdate(
    id,
    { status: ORDER_STATUS_CANCELLED },
    { new: true },
  );
};
//! confirm order service
const confirmOrder = async (id, user) => {
  const order = await getOrderById(id, user);

  //? Payment Pending

  if (order.status !== ORDER_STATUS_PENDING) {
    throw {
      message: "Order Cannot be confirmed",
    };
  }
  return await orderModel.findByIdAndUpdate(
    id,
    { status: ORDER_STATUS_CONFIRMED },
    { new: true },
  );
};

//? Payment via cash
const orderPaymentViaCash = async (id, user) => {
  console.log(id, user);

  const order = await getOrderById(id, user);
  console.log(order);


  const orderPayment = await Payment.create({
    method: "CASH",
    amount: order.totalPrice,
  });

  return await orderModel.findByIdAndUpdate(
    id,
    {
      status: ORDER_STATUS_CONFIRMED,
      payment: orderPayment._id,
    },
    { returnDocument: "after"  },
  );
};

//? payment via khalti
const orderPaymentViaKhalti = async (id, user) => {
  const order = await getOrderById(id, user);

  const orderPayment = await Payment.create({
    method: "ONLINE",
    amount: order.totalPrice,
  });

  await orderModel.findByIdAndUpdate(id, {
    payment: orderPayment._id,
  });

  return await payViaKhalti({
    amount: order.totalPrice,
    orderNumber: order.orderNumber,
    orderId: order._id,
    orderName: order.orderItems[0].product.name,
    customerInfo: {
      name: order.user.name,
      email: order.user.email,
      phone: order.user.phone,
    },
  });
};

//? payment via stripe
const orderPaymentViaStripe = async (id, user) => {
  const order = await getOrderById(id, user);

  const orderPayment = await Payment.create({
    method: "CARD",
    amount: order.totalPrice,
  });

  await orderModel.findByIdAndUpdate(id, {
    payment: orderPayment._id,
  });

  return await payViaStripe({
    amount: order.totalPrice,
    orderId: order.orderNumber,
    customerInfo: {
      name: order.user.name,
      email: order.user.email,
      phone: order.user.phone,
    },
  });
};

export default {
  createOrders,
  getAllOrders,
  getAllOrdersByUser,
  getOrderById,
  getOrdersByMerchant,
  updateOrderStatus,
  deleteOrders,
  cancelOrder,
  confirmOrder,
  orderPaymentViaCash,
  orderPaymentViaKhalti,
  orderPaymentViaStripe,
};
