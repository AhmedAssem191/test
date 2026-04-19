import { UserModel } from "../../DB/Models/user.model.js";

export const signup = async (req, res) => {
    const { firstName, lastName, email, password, gender, DOB } = req.body;

    try {
        // create user
        const user = await UserModel.create({
            firstName,
            lastName,
            email,
            password,
            gender,
            DOB,
        });

        return res.status(200).json({ message: "done", });
    } catch (error) {
        return res.status(404).json({ message: 'error',  });
    }
}; // القوس ده لازم يقفل الـ function كلها هنا