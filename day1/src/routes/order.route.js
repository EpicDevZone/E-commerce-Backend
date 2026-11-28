import express from "express";
import orderController from "../controllers/order.controller.js";
import Auth from "../middlewares/auth.middleware.js";
import {
  ROLE_ADMIN,
  ROLE_CUSTOMER,
  ROLE_MERCHANT,
} from "../constants/roles.js";
import roleBasedAuth from "../middlewares/roleBasedAuth.middleware.js";
import validate from "../middlewares/validator.middlleware.js";
import orderSchema from "../libs/schema/order.schema.js";

const router = express.Router();

//! Create order route
router.post(
  "/",
  Auth,
  roleBasedAuth(ROLE_CUSTOMER),
  validate(orderSchema.orderSchema),
  orderController.createOrders,
);

//! Get all orders route
router.get("/", Auth, roleBasedAuth(ROLE_ADMIN), orderController.getAllOrders);

//! Get all orders by user route
router.get(
  "/users",
  Auth,
  roleBasedAuth(ROLE_CUSTOMER),
  orderController.getAllOrdersByUser,
);

//! Get orders by merchant route (must be before "/:id")
router.get(
  "/merchants",
  Auth,
  roleBasedAuth(ROLE_MERCHANT),
  orderController.getOrdersByMerchant,
);

//! Get order by id route (keep after the fixed paths)
router.get("/:id", Auth, orderController.getOrderById);

//! Update order status route
router.put(
  "/:id/status",
  Auth,
  roleBasedAuth(ROLE_ADMIN),
  validate(orderSchema.orderStatusSchema),
  orderController.updateOrderStatus,
);

//! Delete order route
router.delete(
  "/:id",
  Auth,
  roleBasedAuth(ROLE_ADMIN),
  orderController.deleteOrders,
);

//! Cancel order route
router.patch("/:id/cancel", Auth, orderController.cancelOrder);

//! Confirm order route
router.patch("/:id/confirm", Auth, orderController.confirmOrder);

//! Payment via cash
router.put(
  "/:id/payment/cash",
  Auth,
  roleBasedAuth(ROLE_CUSTOMER),
  orderController.orderPaymentViaCash,
);

//! Payment via khalti
router.put(
  "/:id/payment/khalti",
  Auth,
  roleBasedAuth(ROLE_CUSTOMER),
  orderController.orderPaymentViaKhalti,
);

//! Payment via stripe
router.put(
  "/:id/payment/stripe",
  Auth,
  roleBasedAuth(ROLE_CUSTOMER),
  orderController.orderPaymentViaStripe,
);

export default router;