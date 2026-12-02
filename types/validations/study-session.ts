import z from 'zod';

function toUtcIsoString(localDateTime: string, tzOffsetMinutes: number): string {
  // localDateTime comes from <input type="datetime-local"> as "YYYY-MM-DDTHH:mm"
  const utcMs = Date.parse(`${localDateTime}:00Z`);
  if (Number.isNaN(utcMs)) return localDateTime;
  return new Date(utcMs + tzOffsetMinutes * 60 * 1000).toISOString();
}

export const StudySessionsSchema = z.object({
    title: z.string().trim().min(1,'Title is required'),
    start_time: z.string().trim().min(1,'Start time is required'),
    end_time: z.string().trim(). min(1, 'End time is required'),
    tzOffset: z.coerce.number().int().default(0),
    task_id: z.preprocess(
        (val) => (val === '' || val === null || val === undefined ? null : val),
        z.coerce.number().int().positive().nullable()
    ),
    notes: z
        .string()
        .trim()
        .optional()
        .transform((val) => val || null),
    status: z.enum(["scheduled", "in-progress", "completed", "cancelled"]),
    
})
.refine((data) => new Date(data.end_time) > new Date(data.start_time), {
  message: 'End time must be after start time',
  path: ['end_time'],
})
.transform(({ tzOffset, start_time, end_time, ...rest }) => ({
  ...rest,
  start_time: toUtcIsoString(start_time, tzOffset),
  end_time: toUtcIsoString(end_time, tzOffset),
})
);

export function validateStudySessionForm(formData: FormData) {
    return StudySessionsSchema.safeParse({
        title: formData.get('title'),
        start_time: formData.get('start_time'),
        end_time: formData.get('end_time'),
        tzOffset: formData.get('tzOffset') ?? 0,
        task_id: formData.get('task_id'),
        status: formData.get('status'),
        notes: formData.get('notes'),
    });
}
