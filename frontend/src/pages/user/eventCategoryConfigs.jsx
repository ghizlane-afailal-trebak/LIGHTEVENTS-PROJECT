// eventCategoryConfigs.js
const eventCategoryConfigs = {
  wedding: {
      media: {
          type: 'video',
          url: '/assets/media/wedding.mp4',
      },
      readyOfferTypes: ['Wedding Planner', 'Decorations', 'Catering'],
  },
  birthday: {
      media: {
          type: 'image',
          url: '/assets/media/birthday.jpg',
      },
      readyOfferTypes: ['Birthday Cake', 'Venue', 'Entertainment'],
  },
  academicEvent: {
      media: {
          type: 'video',
          url: '/assets/media/academic_event.mp4',
      },
      readyOfferTypes: ['Conference Speaker', 'Venue', 'Catering'],
  },
  meeting: {
      media: {
          type: 'image',
          url: '/assets/media/meeting.jpg',
      },
      readyOfferTypes: ['Meeting Rooms', 'Projectors', 'Catering'],
  },
  // Add other categories as needed
};

export default eventCategoryConfigs;