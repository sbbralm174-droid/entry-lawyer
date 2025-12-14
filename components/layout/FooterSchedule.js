'use client'

import { useState } from 'react'
import { Calendar, Clock } from 'lucide-react'

export default function FooterSchedule() {
  const [selectedDate, setSelectedDate] = useState('')
  const [selectedTime, setSelectedTime] = useState('')

  const timeSlots = [
    '09:00 AM', '10:00 AM', '11:00 AM',
    '02:00 PM', '03:00 PM', '04:00 PM'
  ]

  return (
    <div className="bg-gradient-to-r from-primary-700 to-primary-800 rounded-xl p-6">
      <h3 className="font-serif text-xl font-semibold text-white mb-4">
        Schedule a Consultation
      </h3>
      
      <form className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-white mb-2">
            <Calendar className="w-4 h-4 inline mr-2" />
            Select Date
          </label>
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="w-full px-4 py-2 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-white"
            min={new Date().toISOString().split('T')[0]}
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-white mb-2">
            <Clock className="w-4 h-4 inline mr-2" />
            Select Time
          </label>
          <div className="grid grid-cols-3 gap-2">
            {timeSlots.map((time) => (
              <button
                key={time}
                type="button"
                onClick={() => setSelectedTime(time)}
                className={`py-2 rounded-lg transition-colors ${
                  selectedTime === time
                    ? 'bg-white text-primary-700'
                    : 'bg-white/10 text-white hover:bg-white/20'
                }`}
              >
                {time}
              </button>
            ))}
          </div>
        </div>
        
        <button
          type="submit"
          className="w-full bg-white text-primary-700 font-semibold py-3 rounded-lg hover:bg-gray-100 transition-colors"
        >
          Book Appointment
        </button>
      </form>
    </div>
  )
}