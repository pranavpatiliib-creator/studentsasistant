const Joi = require('joi');

const validate = (schema, source = 'body') => (req, res, next) => {
  const { error, value } = schema.validate(req[source], { abortEarly: false, stripUnknown: true });

  if (error) {
    res.status(400);
    return next(new Error(error.details.map((d) => d.message).join(', ')));
  }

  req[source] = value;
  return next();
};

module.exports = { Joi, validate };
