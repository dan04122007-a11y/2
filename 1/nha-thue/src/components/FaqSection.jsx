import { Accordion, AccordionDetails, AccordionSummary, Typography } from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

const FAQS = [
  ["Tiền cọc và tiền thuê trả thế nào?", "Mỗi chủ nhà có quy định riêng. Hãy hỏi rõ số tháng cọc, ngày đóng tiền hằng tháng và điều kiện hoàn cọc, rồi ghi vào hợp đồng."],
  ["Điện, nước, internet tính ra sao?", "Tin đăng nên ghi rõ giá điện, nước và phí dịch vụ. Nếu chưa thấy, bạn hỏi chủ nhà trước khi đi xem."],
  ["Tôi có cần xem nhà trực tiếp không?", "Có. Nên xem tận nơi vào ban ngày, kiểm tra điện nước, độ ồn và an ninh khu vực trước khi quyết định."],
  ["Làm sao đăng tin cho thuê?", "Vào mục Đăng tin, điền thông tin nhà và số điện thoại liên hệ. Tin xuất hiện ngay trong danh sách tìm nhà."],
];

export default function FaqSection() {
  return (
    <>
      <Typography variant="h5" component="h2" sx={{ mb: 2 }}>Câu hỏi thường gặp</Typography>
      {FAQS.map(([q, a]) => (
        <Accordion key={q} disableGutters elevation={0} sx={{ border: "1px solid #e8dfd3", "&:not(:last-child)": { borderBottom: 0 } }}>
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Typography sx={{ fontWeight: 600 }}>{q}</Typography>
          </AccordionSummary>
          <AccordionDetails>
            <Typography color="text.secondary" sx={{ maxWidth: "70ch", lineHeight: 1.7 }}>{a}</Typography>
          </AccordionDetails>
        </Accordion>
      ))}
    </>
  );
}
