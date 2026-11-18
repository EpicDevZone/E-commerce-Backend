import { ROLE_ADMIN } from "../constants/roles.js";
import orderModel from "../models/Order.model.js";
import userModel from "../models/User.model.js";
import {
  ORDER_STATUS_CANCELLED,
  ORDER_STATUS_CONFIRMED,
  ORDER_STATUS_PENDING,
} from "../constants/orderStatus.js";
import crypto from "crypto";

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
  const orders = await orderModel
    .find()
    .populate("user", "name email phone")
    .populate("orderItems.product", "name brand category price imageUrls");
  if (!orders) {
    throw {
      statusCode: 404,
      message: "Order Not Found ",
    };
  }
  return orders;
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
    .populate("orderItems.product", "name brand category price imageUrls");

  if (!order) {
    throw {
      statusCode: 404,
      message: "Order Not Found ",
    };
  }

  if (order.user.toString() !== user.id && !user.roles.includes(ROLE_ADMIN)) {
    throw {
      statusCode: 403,
      message: "Access Denied",
    };
  }

  return order;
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

export default {
  createOrders,
  getAllOrders,
  getAllOrdersByUser,
  getOrderById,
  updateOrderStatus,
  deleteOrders,
  cancelOrder,
  confirmOrder,
};
