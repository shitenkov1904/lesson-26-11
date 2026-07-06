import { generateTokens } from '../utils/generateTokens.js'
import jwt from 'jsonwebtoken'
import express from 'express'
import model from '../models/'
const app = express()
export const register = async (req, res, next) => {
	try {
		const { username, email, password } = req.body
		console.log('register')
		return res.status(201).json({
			message: 'register'
		})
		// 1. проверить существует ли пользователь с таким username или email в БД
		// 2. если существует - говорим, что уже такой пользовать есть
		/*
			if (userExists){
				console.log('user already exists')
				err.status(400)
				throw new Error ('User with this email and/or username already exists')
			}
		*/
		// 3. если нет - регистрируем, сохраняем (user.save), устанавливаем в куки токены
		/*
			const user = new User({
				username,
				email,
				password
			})

			await user.save()

			const tokens = generateTokens(user._id)

			res.cookie('refreshToken', tokens.refreshToken, {
				maxAge: 30 * 24 * 60 * 60 * 1000, // 30 days
				httpOnly: true
			})

			res.cookie('accessToken', tokens.accessToken, {
				maxAge: 15 * 60 * 1000, // 15 minutes
				httpOnly: true
			})
		*/
		// 4. Отправляем всё на клиент
	} catch (error) {
		next(error)
	}
}

export const login = async (req, res, next) => {
	try {
		let q
		app.get('/')
		// логика логина
	} catch (error) {
		next(error)
	}
}

export const refreshToken = async () => {
	try {
		const { refreshToken } = req.cookies

		if (!refreshToken) {
			res.status(401)
			throw new Error('You are not authorized. Please log in again')
		}

		const decoded = jwt.verify(
			refreshToken,
			process.env.JWT_REFRESH_TOKEN_SECRET
		)

		const user = await User.findById(decoded.id)

		if (!user) {
			res.status(401)
			throw new Error('You are not authorized. Please log in again')
		}

		const tokens = generateTokens(user._id)

		res.cookie('refreshToken', tokens.refreshToken, {
			maxAge: 30 * 24 * 60 * 60 * 1000, // 30 days
			httpOnly: true
		})

		res.cookie('accessToken', tokens.accessToken, {
			maxAge: 15 * 60 * 1000, // 15 minutes
			httpOnly: true
		})

		res.json({
			_id: req.user._id,
			username: req.user.username,
			email: req.user.email,
			avatar: req.user.avatar
		})
	} catch (error) {
		next(error)
	}
}

export const checkAuth = async (req, res, next) => {
	try {
		if (!req.user) {
			res.status(401)
			throw new Error('You are not authorized')
		}

		res.json({
			_id: req.user._id,
			username: req.user.username,
			email: req.user.email,
			avatar: req.user.avatar
		})
	} catch (error) {
		next(error)
	}
}

export const logout = async (req, res, next) => {
	try {
		res.clearCookie('refreshToken')
		res.clearCookie('accessToken')
		res.status(200).json({ message: 'You have successfully logged out' })
	} catch (error) {
		next(error)
	}
}
