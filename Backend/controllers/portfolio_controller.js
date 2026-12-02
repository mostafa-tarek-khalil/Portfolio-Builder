import Portfolio from "../models/portfolio_model.js";
import User from "../models/user_model.js";

export const createPortfolio = async (req, res) => {
    try {
        const userId = req.user._id

        const existingPortfolio = await Portfolio.findOne({ user: userId });
        if (existingPortfolio) {
            return res.status(409).json({ status: "Fail", message: "You already have a portfolio." });
        }
        const { personal, skills, positions, education, projects, socials, templateId } = req.body;
        const portfolio = await Portfolio.create({
            user: userId,
            personal,
            skills,
            positions,
            education,
            projects,
            socials,
            templateId,
            published: false
        });
        return res.status(201).json({
            status: "Success",
            message: "Portfolio created successfully.",
            portfolio
        });
    } catch (error) {
        console.log(error)

        return res.status(500).json({ status: "Failed", message: "Internal Server Error" })
    }
};

export const getMyPortfolio = async (req, res) => {
    try {
        const userId = req.user._id

        const existPortfolio = await Portfolio.findOne({ user: userId })
        if (!existPortfolio) {
            return res.status(404).json({ status: "Failed", message: "Portfolio not found" })
        }

        return res.status(200).json({ status: "Success", portfolio: existPortfolio })
    } catch (error) {
        console.log(error)

        return res.status(500).json({ status: "Failed", message: "Internal Server Error" })
    }

}

export const updatePortfolio = async (req, res) => {
    try {
        const userId = req.user._id;

        const existPortfolio = await Portfolio.findOne({ user: userId });

        if (!existPortfolio) {
            return res.status(404).json({ status: "Failed", message: "Portfolio not found" });
        }

        const {
            personal,
            skills,
            positions,
            education,
            projects,
            socials,
            templateId
        } = req.body;

        existPortfolio.personal = personal;
        existPortfolio.skills = skills;
        existPortfolio.positions = positions;
        existPortfolio.education = education;
        existPortfolio.projects = projects;
        existPortfolio.socials = socials;
        existPortfolio.templateId = templateId;

        await existPortfolio.save();

        return res.status(200).json({ status: "Success", message: "Portfolio updated successfully", portfolio: existPortfolio });

    } catch (error) {
        console.log(error);

        return res.status(500).json({ status: "Failed", message: "Internal Server Error" });
    }
};

export const deletePortfolio = async (req, res) => {
    try {
        const userId = req.user._id;

        const existPortfolio = await Portfolio.findOne({ user: userId });

        if (!existPortfolio) {
            return res.status(404).json({ status: "Failed", message: "Portfolio not found" });
        }

        await existPortfolio.deleteOne();

        return res.status(200).json({ status: "Success", message: "Portfolio deleted successfully" })
    } catch (error) {
        console.log(error);

        return res.status(500).json({ status: "Failed", message: "Internal Server Error" });
    }
}

export const updatePublishStatus = async (req, res) => {
    try {
        const userId = req.user._id;
        const { published } = req.body

        const existPortfolio = await Portfolio.findOne({ user: userId });

        if (!existPortfolio) {
            return res.status(404).json({ status: "Failed", message: "Portfolio not found" });
        }

        if (typeof published !== "boolean") {
            return res.status(400).json({ status: "Failed", message: "Published must be a boolean value" });
        }

        existPortfolio.published = published;

        await existPortfolio.save()

        return res.status(200).json({ status: "Success", message: "Portfolio updated successfully", portfolio: existPortfolio });

    } catch (error) {
        console.log(error);

        return res.status(500).json({ status: "Failed", message: "Internal Server Error" });
    }
}

export const getPublicPortfolio = async (req, res) => {
    try {
        const userId = req.params.userId;

        const existPortfolio = await Portfolio.findOne({ user: userId, published: true });

        if (!existPortfolio) {
            return res.status(404).json({ status: "Failed", message: "Published portfolio not found" });
        }

        return res.status(200).json({
            status: "Success", portfolio: existPortfolio
        });

    } catch (error) {
        console.log(error);

        return res.status(500).json({ status: "Failed", message: "Internal Server Error" });
    }
};
