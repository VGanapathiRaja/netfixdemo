const mongoose = require("mongoose");
const dbSchema = new mongoose.Schema({
    userEmail:{
        type: String,
        required: true
    }
},{
    collection:"useraccounts"
});
module.exports = mongoose.model("useraccounts",dbSchema);