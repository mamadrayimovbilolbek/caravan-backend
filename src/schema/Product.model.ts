import mongoose, { Schema } from "mongoose";
import {
    ProductCollection,
    ProductColor,
    ProductStatus,
    ProductStorage,
} from "../libs/enums/product.enums";

const productSchema = new Schema(
    {
        productStatus: {
            type: String,
            enum: ProductStatus,
            default: ProductStatus.PAUSE,
        },

        productCollection: {
            type: String,
            enum: ProductCollection,
            required: true,
        },

        productName: {
            type: String,
            required: true,
        },

        productBrand: {
            type: String,
            required: true,
        },

        productPrice: {
            type: Number,
            required: true,
            min: 0,
        },

        productLeftCount: {
            type: Number,
            required: true,
            min: 0,
        },

        productColor: {
            type: String,
            enum: ProductColor,
            required: true,
        },

        productStorage: {
            type: Number,
            enum: Object.values(ProductStorage).filter(
                (value) => typeof value === "number"
            ),
        },

        productDesc: {
            type: String,
            required: true,
        },

        productImages: {
            type: [String],
            default: [],
        },

        productViews: {
            type: Number,
            default: 0,
        },
    },
    { timestamps: true }
);

productSchema.index(
    {
        productBrand: 1,
        productName: 1,
        productColor: 1,
        productStorage: 1,
    },
    { unique: true }
);

export default mongoose.model("Product", productSchema);