import orderModel from "../models/orderModel.js";
import userModel from "../models/usermodels.js";

const placeOrder = async (req, res) => {
try {

    const newOrder = new orderModel({
        userId: req.userId,     // get from token
        items: req.body.items,
        amount: req.body.amount,
        address: req.body.address,
        payment:false           // COD not paid yet
    });

    await newOrder.save();

    // clear user cart
    await userModel.findByIdAndUpdate(req.userId,{cartData:{}});

    res.json({
        success:true,
        message:"Order placed successfully",
        orderId:newOrder._id
    });

}
catch(error){
    console.log(error);
    res.json({
        success:false,
        message:error.message
    });
}
};


const userOrders = async (req, res) => {
    try {
        const orders = await orderModel.find({userId:req.userId});
        res.json({success:true, data:orders});
    } catch(error) {
        console.log(error);
        res.json({success:false, message:"Error"});
    }
}


const listOrders = async(req, res) => {
    try {
        const orders = await orderModel.find({});
        res.json({success:true, data :orders})
    } catch(error) {
        console.log(error);
        res.json({success:false, message:"Error"})
    }
}

const updateStatus = async(req, res) => {
    try {
        await orderModel.findByIdAndUpdate(req.body.orderId, {status:req.body.status});
        res.json({success:true, message:"Updated"});
    } catch(error){
        console.log(error);
        res.json({success:false, message:"Error"})
    }
}

export { placeOrder, userOrders, listOrders, updateStatus};