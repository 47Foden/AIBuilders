export default function mode(req,res) {
  res.setHeader('Cache-Control','no-store')
  res.end(process.env.OPENAI_API_KEY?'AI':'local')
}
