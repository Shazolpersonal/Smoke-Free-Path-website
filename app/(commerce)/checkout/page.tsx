import { WhatsAppOrder } from "@/components/commerce/WhatsAppOrder";

/**
 * অর্ডার পেজ — হোয়াটসঅ্যাপ ব্যবস্থা (সজলের সিদ্ধান্ত, ১৫ ডিসেম্বর ২০২৬)।
 * আগের ফর্ম/গেটওয়ে পথ ভবিষ্যতের জন্য রাখা আছে, এখন চালু নয়।
 */
export default function CheckoutPage() {
  return <WhatsAppOrder variant="self" />;
}
