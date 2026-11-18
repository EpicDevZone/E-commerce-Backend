const logger = (req, res, next) => {
  const httpMethod = req.method;
  const url = req.originalUrl;
  const timestamp = new Date().toISOString();

  console.log(`[${timestamp}] ${httpMethod} ${url}`);

  next();
};

export default logger;