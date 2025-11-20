const Joi = require("joi");

const postValidationSchema = Joi.object({
    title: Joi.string()
        .required()
        .trim()
        .messages({
            'string.base': '"Title" must be a string',
            'string.empty': '"Title" cannot be empty',
            'any.required': '"Title" is required'
        }),
    
    content: Joi.string()
        .required()
        .trim()
        .messages({
            'string.base': '"Content" must be a string',
            'string.empty': '"Content" cannot be empty',
            'any.required': '"Content" is required'
        }),
    
    userId: Joi.string()
        .required()
        .messages({
            'string.base': '"User ID" must be a string',
            'any.required': '"User ID" is required'
        })
});

const validatePost = (data) => {
    return postValidationSchema.validate(data);
};

module.exports = {
    validatePost
};