import orderService from "../services/order.service.js";

//! Create  order controller
const createOrders = async (req, res) => {
  try {
    const orders = await orderService.createOrders(req.body, req.user);

    return res.status(201).json({
      message: "Order created successfully",
      data: orders,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Failed to create order",
      error: error.message,
    });
  }
};

//! get all orders controller
const getAllOrders = async (req, res) => {
  try {
    const orders = await orderService.getAllOrders();
    return res.status(200).json({
      message: "Orders retrieved successfully",
      data: orders,
    });
  } catch (error) {
    return res
      .status(404)
      .json({ message: "Order Not found", error: error.message });
  }
};
//! get all orders by user controller
const getAllOrdersByUser = async (req, res) => {
  try {
    const orders = await orderService.getAllOrdersByUser(req.user.id);
    return res.status(200).json({
      message: "Orders retrieved successfully",
      data: orders,
    });
  } catch (error) {
    return res
      .status(404)
      .json({ message: "Order Not found", error: error.message });
  }
};

//! get  order by Id controller
const getOrderById = async (req, res) => {
  try {
    const order = await orderService.getOrderById(req.params.id, req.user);

    return res.status(200).json({
      message: "Order retrieved successfully",
      data: order,
    });
  } catch (error) {
    return res
      .status(error.statusCode || 404)
      .json({ message: "Order Not found", error: error.message });
  }
};

//? get orders by merchant
const getOrdersByMerchant = async (req, res) => {
  try {
    const orders = await orderService.getOrdersByMerchant(req.user._id);

    console.log(req.user._id);

    res.json(orders);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

//! Update order status controller
const updateOrderStatus = async (req, res) => {
  try {
    const order = await orderService.updateOrderStatus(req.params.id, req.body);

    return res.status(200).json({
      message: "Order retrieved successfully",
      data: order,
    });
  } catch (error) {
    return res
      .status(error.statusCode || 404)
      .json({ message: "Order Not found", error: error.message });
  }
};
//! Delete  orders controller
const deleteOrders = async (req, res) => {
  try {
    const order = await orderService.deleteOrders(req.params.id);

    return res.status(200).json({
      message: "Orders Deleted successfully",
      data: order,
    });
  } catch (error) {
    return res
      .status(404)
      .json({ message: "Order Not found", error: error.message });
  }
};
//! cancel  order controller
const cancelOrder = async (req, res) => {
  try {
    const order = await orderService.cancelOrder(req.params.id, req.user);

    return res.status(201).json({
      message: "Order Cancel successfully",
      data: order,
    });
  } catch (error) {
    return res.status(400).json({
      message: "Failed to cancel order",
      error: error.message,
    });
  }
};
//! confirm  order controller
const confirmOrder = async (req, res) => {
  try {
    const order = await orderService.confirmOrder(req.params.id, req.user);

    return res.status(201).json({
      message: "Order Cancel successfully",
      data: order,
    });
  } catch (error) {
    return res.status(400).json({
      message: "Failed to cancel order",
      error: error.message,
    });
  }
};

//? payment via cash
const orderPaymentViaCash = async (req, res) => {
  try {
    console.log("Cash payment controller called");
    console.log(req.params.id , req.user);
    const order = await orderService.orderPaymentViaCash(
      req.params.id,
      req.user,
    );

    res.json(order);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

//? payment via khalti
const orderPaymentViaKhalti = async (req, res) => {
  try {
    const order = await orderService.orderPaymentViaKhalti(
      req.params.id,
      req.user,
    );

    console.log(order);

    res.json(order);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

//? payment via stripe
const orderPaymentViaStripe = async (req, res) => {
  try {
    const order = await orderService.orderPaymentViaStripe(
      req.params.id,
      req.user,
    );

    res.json(order);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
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
  orderPaymentViaCash,
  orderPaymentViaKhalti,
  orderPaymentViaStripe,
  getOrdersByMerchant,
};
