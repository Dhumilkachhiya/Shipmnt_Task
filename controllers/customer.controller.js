const Customer = require("../models/customer");

const makeCustomer = async (req, res) => {
    try {
        const { name, category, address, opening_balance } = req.body;

        if (!name || !category || !address) {
            return res.status(400).json({
                error: "FIELD_MISSING",
                message: "require to add field"
            });
        }
        if (opening_balance < 0) {
            return res.status(400).json({
                error: "BALANCE_NEGATIVE",
                message: "opening balance must be greater then zero"
            });
        }
        if (category !== "b2b" && category !== "b2c") {
            return res.status(400).json({
                error: "WRONG_CATEGORY",
                message: "Category must be b2b or b2c"
            });
        }

        const duplicateCustomer = await Customer.findOne({ name });
        if (duplicateCustomer) {
            return res.status(409).json({
                error: "CUSTOMER_ALLREADY_EXIST",
                message: "customer must be unique"
            });
        }

        const CustomerCreate = await Customer.create({
            name,
            category,
            address,
            opening_balance
        });

        return res.status(201).json({
            status: 201,
            data: {
                id: CustomerCreate._id,
                name: CustomerCreate.name,
                category: CustomerCreate.category,
                address: CustomerCreate.address,
                balance: CustomerCreate.opening_balance,

            }
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: "Internal Server Error"
        });
    }
};

const getCustomer = async (req, res) => {
    try {
        const { id } = req.params.id;
        console.log(id);
        const findCustomer = await Customer.findById(id);
        if (!findCustomer) {
            return res.status(404).json({
                error: "CUSTOMER_NOT_FOUND",
                massege: "no customer with that id"
            });
        }

        return res.status(200).json(findCustomer);
    } catch {
        res.status(500).json({
            success: false,
            message: "Internal Server Error"
        });
    }
};

module.exports = {
    makeCustomer,
    getCustomer
};


