import path from 'path'
import { __dirname } from './constants.js'

export const getPath = filename =>
	path.join(__dirname, '../pages', `${filename}.html`)
