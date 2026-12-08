import User from "../models/User.js"

// Registrar un usuario
export const register = async (req, res) => {
  try {
    const { username, email, password } = req.body

    const existingUser = await User.findOne({ email })
    if (existingUser) {
      return res.status(400).json({ message: "El email ya está registrado" })
    }

    const newUser = new User({ username, email, password })
    await newUser.save()

    res.status(200).json({
      message: "Usuario creado correctamente",
      user: {
        _id: newUser._id,
        username: newUser.username,
        email: newUser.email,
      },
    })
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error al registrar usuario", error: error.message })
  }
}

// Logear un usuario
export const login = async (req, res) => {
  try {
    const { email, password } = req.body

    const user = await User.findOne({ email })
    if (!user) {
      return res.status(400).json({ message: "Usuario no encontrado" })
    }

    if (user.password !== password) {
      return res.status(400).json({ message: "Contraseña incorrecta" })
    }

    res.status(200).json({
      message: "Login correcto",
      user: {
        _id: user._id,
        username: user.username,
        email: user.email,
      },
    })
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error en el login", error: error.message })
  }
}

// Obtener todos los usuarios
export const getAllUsers = async (req, res) => {
  try {
    const users = await User.find()
    res.status(200).json(users)
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error al obtener usuarios", error: error.message })
  }
}
