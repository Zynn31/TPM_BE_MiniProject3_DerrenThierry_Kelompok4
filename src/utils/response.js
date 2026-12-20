export const sendSuccess = (res, data, message = 'Berhasil', status = 200) =>
  res.status(status).json({ success: true, message, data });

export const sendError = (res, message, status = 500, errors = null) =>
  res.status(status).json({ success: false, message, ...(errors && { errors }) });