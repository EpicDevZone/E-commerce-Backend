import express from "express";
import orderController from "../controllers/order.controller.js";
import Auth from "../middlewares/auth.middleware.js";
import { ROLE_ADMIN, ROLE_CUSTOMER } from "../constants/roles.js";
import roleBasedAuth from "../middlewares/roleBasedAuth.middleware.js";
import validate from "../middlewares/validator.middlleware.js";
import orderSchema from "../libs/schema/order.schema.js";

const router = express.Router();

//! Create orders route
router.post(
  "/",
  Auth,
  roleBasedAuth(ROLE_CUSTOMER),
  validate(orderSchema.orderSchema),
  orderController.createOrders,
);

//! Get all orders route
router.get("/", Auth, roleBasedAuth(ROLE_ADMIN), orderController.getAllOrders);

//!Get All Orders By User route
router.get(
  "/users",
  Auth,
  roleBasedAuth(ROLE_CUSTOMER),
  orderController.getAllOrdersByUser,
);

//! Get  orders by Id route
router.get("/:id", Auth, orderController.getOrderById);

//! Update Order Status
router.put(
  "/:id/status",
  Auth,
  roleBasedAuth(ROLE_ADMIN),
  validate(orderSchema.orderStatusSchema),
  orderController.updateOrderStatus,
);

//! Delete  orders  route
router.delete(
  "/:id",
  Auth,
  roleBasedAuth(ROLE_ADMIN),
  orderController.deleteOrders,
);

//!Cancel order route
router.patch(
  "/:id/cancel",
  Auth,
  roleBasedAuth(ROLE_CUSTOMER),
  orderController.cancelOrder,
);
//!confirm order route
router.patch(
  "/:id/confirm",
  Auth,
  roleBasedAuth(ROLE_CUSTOMER),
  orderController.confirmOrder,
);

export default router;
