import {catchAsyncErrors} from "../middlewares/catchAsyncErrors.js"
import ErrorHandler from "../middlewares/error.js"
import { Message } from '../models/messageSchema.js';

export const sendMessage = catchAsyncErrors(async (req, res, next) => {
  const { senderName, senderEmail, message } = req.body || {};

  if (!senderName || !senderEmail || !message) {
    return next(new ErrorHandler("Please fill in all fields", 400));
  }

  const data = await Message.create({
    senderName,
    senderEmail,
    message,
  });

  res.status(201).json({
    success: true,
    message: "Message sent successfully",
    data,
  });
});

export const getAllMessage = catchAsyncErrors(async(req, res, next) => {
    const message = await Message.find();
    res.status(200).json({
        success: true,
        message,
    });
});


export const deleteMessage = catchAsyncErrors(async(req, res, next) => {
    const { id } = req.params;
    const message = await Message.findById(id);
    if (!message) {
        return next(new ErrorHandler("Message Already Deleted", 400));
    }

    await message.deleteOne();
    res.status(200).json({
        success: true,
        message: "Message Deleted",
    });
})