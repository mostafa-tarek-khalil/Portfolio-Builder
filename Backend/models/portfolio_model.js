
import mongoose from "mongoose";

const experienceSchema = new mongoose.Schema({
    job: {
        type: String,
        trim: true
    },
    company: {
        type: String,
        trim: true
    },
    years: {
        type: String,
        trim: true
    },
    desc: {
        type: String,
        trim: true
    }
});

const educationSchema = new mongoose.Schema({
    degree: {
        type: String,
        trim: true
    },
    school: {
        type: String,
        trim: true
    },
    years: {
        type: String,
        trim: true
    }
});

const projectSchema = new mongoose.Schema({
    name: {
        type: String,
        trim: true
    },
    github: {
        type: String,
        trim: true
    },
    demo: {
        type: String,
        trim: true
    },
    desc: {
        type: String,
        trim: true
    }
});

const portfolioSchema = new mongoose.Schema({

    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
        unique: true
    },

    personal: {
        name: {
            type: String,
            trim: true
        },
        title: {
            type: String,
            trim: true
        },
        email: {
            type: String,
            trim: true
        },
        phone: {
            type: String,
            trim: true
        },
        location: {
            type: String,
            trim: true
        },
        bio: {
            type: String,
            trim: true
        },
        photo: {
            type: String
        }
    },

    skills: {
        type: [String],
        default: []
    },

    positions: {
        type: [experienceSchema],
        default: []
    },

    education: {
        type: [educationSchema],
        default: []
    },

    projects: {
        type: [projectSchema],
        default: []
    },

    socials: {
        linkedin: {
            type: String,
            trim: true
        },
        github: {
            type: String,
            trim: true
        },
        website: {
            type: String,
            trim: true
        }
    },

    templateId: {
        type: Number,
        min: 1,
        max: 4,
        default: 1
    },

    published: {
        type: Boolean,
        default: false
    }

}, {
    timestamps: true
});

const Portfolio = mongoose.models.Portfolio ||
    mongoose.model("Portfolio", portfolioSchema);

export default Portfolio;
