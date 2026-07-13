import Chat from '../models/chatModel.js'
import Emote from '../models/emotionModel.js'
import emoteLink from '../utils/emoteLink.js'

export const emotionHandlers = (socket, io) => {
	socket.on('sendMessage', async ({ chatId, authorId, emote }) => {
		try {
			// message validation
			// message save to DB
			const emoteImg = emoteLink[emote]
			const fullemote = { authorId, emoteImg}

			io.to(chatId).emit('newEmote', fullemote)
		} catch (error) {
			socket.emit('message_send_error', {
				type: 'INTERNAL_ERROR',
				message: 'failed to send message',
				code: 'INTERNAL_ERROR',
				detail: error.message
			})
		}
	})
}
