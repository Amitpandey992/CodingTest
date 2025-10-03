import Product from "../models/Product.js";

export class ProductController {
    static async createProduct(req, res) {
        try {
            const { name, description, price } = req.body;
            if (!name || price === undefined)
                return res.status(400).json({
                    success: false,
                    data: null,
                    message: "Missing fields",
                });
            const product = await Product.create({
                name,
                description,
                price,
                user: req.user._id,
            });
            res.status(201).json({
                success: true,
                data: product,
                message: "Product created successfully",
            });
        } catch (e) {
            res.status(500).json({
                success: false,
                data: null,
                message: e?.response?.data?.message || e.message,
            });
        }
    }

    static async getProducts(req, res) {
        try {
            const page = Math.max(parseInt(req.query.page || "1", 10), 1);
            const limit = Math.min(
                Math.max(parseInt(req.query.limit || "10", 10), 1),
                50
            );
            const search = (req.query.search || "").trim();
            const filter = search
                ? {
                      name: {
                          $regex: search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
                          $options: "i",
                      },
                  }
                : {};
            const skip = (page - 1) * limit;
            const [items, total] = await Promise.all([
                Product.find(filter)
                    .sort({ createdAt: -1 })
                    .skip(skip)
                    .limit(limit),
                Product.countDocuments(filter),
            ]);
            res.json({
                success: true,
                data: { items, total, page, pages: Math.ceil(total / limit) },
                message: "Products fetched successfully",
            });
        } catch (e) {
            res.status(500).json({
                success: false,
                data: null,
                message: e?.response?.data?.message || e.message,
            });
        }
    }

    static async getProduct(req, res) {
        try {
            const item = await Product.findById(req.params.id);
            if (!item)
                return res.status(404).json({
                    success: false,
                    data: null,
                    message: "Not found",
                });
            res.json({ success: true, data: item, message: "Product found" });
        } catch (e) {
            res.status(400).json({
                success: false,
                data: null,
                message: e?.response?.data?.message || e.message,
            });
        }
    }

    static async updateProduct(req, res) {
        try {
            const { name, description, price } = req.body;
            const item = await Product.findByIdAndUpdate(
                req.params.id,
                { name, description, price },
                { new: true, runValidators: true }
            );
            if (!item)
                return res.status(404).json({
                    success: false,
                    data: null,
                    message: "Not found",
                });
            res.json({ success: true, data: item, message: "Product updated" });
        } catch (e) {
            res.status(400).json({
                success: false,
                data: null,
                message: e?.response?.data?.message || e.message,
            });
        }
    }

    static async deleteProduct(req, res) {
        try {
            const item = await Product.findByIdAndDelete(req.params.id);
            if (!item)
                return res.status(404).json({
                    success: false,
                    data: null,
                    message: "Not found",
                });
            res.json({ success: true, data: item, message: "Product deleted" });
        } catch (e) {
            res.status(400).json({
                success: false,
                data: null,
                message: e?.response?.data?.message || e.message,
            });
        }
    }
}
