export default defineEventHandler(async (event) => {
  const key = `uploads/${Date.now()}-${Math.random().toString(36).slice(2)}.bin`
  return { url: 'https://example-s3-signed-url', key, method: 'PUT' }
})
