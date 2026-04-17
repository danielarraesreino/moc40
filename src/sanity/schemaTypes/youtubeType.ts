import {defineType, defineField} from 'sanity'
import {PlayIcon} from '@sanity/icons'

export const youtubeType = defineType({
  name: 'youtube',
  type: 'object',
  title: 'YouTube Video',
  icon: PlayIcon,
  fields: [
    defineField({
      name: 'url',
      type: 'url',
      title: 'YouTube video URL',
      description: 'Cole aqui o link do YouTube (ex: https://www.youtube.com/watch?v=...)',
      validation: Rule => Rule.required()
    })
  ],
  preview: {
    select: {
      title: 'url'
    },
    prepare({title}) {
      return {
        title: 'Video do YouTube',
        subtitle: title
      }
    }
  }
})
