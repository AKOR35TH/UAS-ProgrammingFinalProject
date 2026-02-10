const { z } = require('zod');

// User creation validation schema
const createUserSchema = z.object({
    name: z.string()
        .min(2, 'Name must be at least 2 characters')
        .max(100, 'Name cannot exceed 100 characters')
        .regex(/^[a-zA-ZÀ-ÿ\s]*$/, 'Name can only contain letters and spaces'),

    email: z.string()
        .email('Invalid email address')
        .max(255, 'Email cannot exceed 255 characters'),

    password: z.string()
        .min(6, 'Password must be at least 6 characters')
        .max(100, 'Password cannot exceed 100 characters')
        .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
        .regex(/[a-z]/, 'Password must contain at least one lowercase letter')
        .regex(/\d/, 'Password must contain at least one number')
});

// User login validation schema
const loginSchema = z.object({
    email: z.string()
        .email('Invalid email address'),

    password: z.string()
        .min(1, 'Password is required')
});

// Validation middleware
const validate = (schema) => (req, res, next) => {
    try {
        const validatedData = schema.parse(req.body);
        req.validatedData = validatedData;
        next();
    } catch (error) {
        if (error instanceof z.ZodError) {
            const errors = error.errors.map(err => ({
                field: err.path.join('.'),
                message: err.message
            }));

            return res.status(400).json({
                error: 'Validation Error',
                details: errors
            });
        }

        return res.status(500).json({
            error: 'Validation processing error'
        });
    }
};

module.exports = {
    createUserSchema,
    loginSchema,
    validate
};