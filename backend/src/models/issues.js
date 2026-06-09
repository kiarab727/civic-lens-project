const { db, DataTypes } = require("../config")

const Issues = db.define(
    "issues",
    {
        id: {
			type: DataTypes.INTEGER,
			allowNull: false,
			autoIncrement: true,
			primaryKey: true
		},
        title: {
			type: DataTypes.STRING,
			allowNull: false
		},
        description: {
			type: DataTypes.STRING,
			allowNull: false
		},
        category: {
			type: DataTypes.STRING,
			allowNull: false
		},
        status: {
			type: DataTypes.STRING,
			allowNull: false
		},
        votes: {
			type: DataTypes.INTEGER,
			allowNull: false,
			min: 0
		}
    },
    {
        timestamps: true
    }
)

module.exports = { Issues }