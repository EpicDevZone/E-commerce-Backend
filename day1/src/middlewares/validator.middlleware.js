const validate = (schema) => (req, res, next) => {
  try {
    const validateData = schema.parse(req.body);
    req.body = validateData;
    return next();
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};

export default validate;
