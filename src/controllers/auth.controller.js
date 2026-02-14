import models from "#bootstrap/models.js";
import catchAsync from "#utils/catchAsync.js";
import bcrypt from 'bcryptjs';

import jwt from "jsonwebtoken";

export const postLogin = catchAsync(async (req, res, next) => {
    const {email, password} = req.body;
    const user = await models.User.findOne({where: {email}});
    if (user && bcrypt.compareSync(password, user.password)) {
        const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, { expiresIn: 60 });
        return res.status(200).json({
            token
        });
    }

    return res.status(422).json({
        message: 'Wrong username or password'
    });
    
});

export const postRegister = catchAsync(async (req, res, next) => {
    const {email, password, name} = req.body;

    const userCount = await models.User.count({where: {email}});
    if (userCount > 0) {
        return res.status(400).json({
            message: 'User already exists'
        });
    }else {
        const user = await models.User.create({email, password: bcrypt.hashSync(password), name});
        return res.status(201).json({
            message: 'User created successfully',
            user
        });
    }
});

export const getProfile = catchAsync(async (req, res, next) => {
    return res.status(200).json({
        user: req.user
    });
});