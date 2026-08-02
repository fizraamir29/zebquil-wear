export interface ChatMessage {
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
}

export async function askAIFashionStylist(userQuery: string): Promise<string> {
  const queryLower = userQuery.toLowerCase();

  // Intelligent context-aware fashion responses tailored for ZEBQUIL WEAR
  if (queryLower.includes('size') || queryLower.includes('fitting') || queryLower.includes('measurement')) {
    return `✨ **ZEBQUIL Fit Guide**:
Our silhouettes are tailored according to modern Pakistani haute couture standards.
• **XS**: Bust 34" | Waist 26" | Hips 36"
• **S**: Bust 36" | Waist 28" | Hips 38"
• **M**: Bust 39" | Waist 31" | Hips 41"
• **L**: Bust 42" | Waist 34" | Hips 44"
• **Custom Tailoring**: We offer complimentary bespoke fitting! Simply add your exact measurements in the Custom Tailoring box on any product page.`;
  }

  if (queryLower.includes('wedding') || queryLower.includes('bridal') || queryLower.includes('barat') || queryLower.includes('walima') || queryLower.includes('mehendi')) {
    return `💍 **Bridal & Festive Recommendations**:
For a **Barat / Formal Evening**, we highly recommend our **ROYAL IVORY HAND-CRAFTED BRIDAL LEHENGA** or **NOIR COUTURE EMBROIDERED VELVET**. Both feature hand-worked tilla and zardozi detailing. Pair with handcrafted black velvet khussas for an iconic luxury look.`;
  }

  if (queryLower.includes('fabric') || queryLower.includes('care') || queryLower.includes('wash')) {
    return `🧵 **Fabric & Care Advice**:
All ZEBQUIL WEAR pieces use 100% pure micro-velvet, raw silk, and bamberg chiffon with authentic hand tilla embroidery.
• **Care**: Dry Clean Only.
• **Storage**: Store in cotton garment bags away from direct sunlight to preserve thread lustre.`;
  }

  if (queryLower.includes('delivery') || queryLower.includes('shipping') || queryLower.includes('days')) {
    return `🚚 **Delivery Timelines**:
• **Pakistan Orders (Lahore, Karachi, Islamabad)**: 2 - 4 business days via Express COD Courier.
• **International Shipping**: 5 - 8 business days worldwide.
• **Custom Tailored Couture**: 7 - 10 days crafting time.`;
  }

  if (queryLower.includes('custom') || queryLower.includes('tailor') || queryLower.includes('stitch')) {
    return `🪡 **Bespoke Customization**:
Yes! Every garment can be customized (sleeve length, lining option, trouser cut, or neckline modification). Leave a note during checkout or request a custom order via our WhatsApp button!`;
  }

  // General Luxury Brand Assistant Response
  return `Welcome to **ZEBQUIL WEAR** Couture Concierge. I am your personal AI Stylist. 
I can assist you with outfit selection, size fitting, wedding guest recommendations, and fabric care. How may I elevate your wardrobe today?`;
}
