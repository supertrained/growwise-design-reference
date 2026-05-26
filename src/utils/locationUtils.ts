/**
 * Extracts the suburb/city from an address string
 * Examples: "123 Main St, Dernancourt SA 5073" -> "Dernancourt"
 */
export const extractSuburbFromAddress = (address: string | null | undefined): string | null => {
  if (!address) return null;
  
  // Try different address formats
  // Australian format: "123 Main St, Dernancourt SA 5073"
  // US format: "123 Main St, Springfield, IL 62701"
  // Simple format: "Dernancourt, South Australia"
  
  // Remove common prefixes and split by commas
  const parts = address.split(',').map(part => part.trim());
  
  if (parts.length >= 2) {
    // Take the second part which is typically the suburb/city
    const suburbanPart = parts[1];
    
    // Remove state codes and postal codes
    // Match patterns like "SA 5073", "IL 62701", "South Australia", etc.
    const cleanSuburb = suburbanPart.replace(/\s+(SA|NSW|VIC|QLD|WA|NT|ACT|TAS|AL|AK|AZ|AR|CA|CO|CT|DE|FL|GA|HI|ID|IL|IN|IA|KS|KY|LA|ME|MD|MA|MI|MN|MS|MO|MT|NE|NV|NH|NJ|NM|NY|NC|ND|OH|OK|OR|PA|RI|SC|SD|TN|TX|UT|VT|VA|WA|WV|WI|WY)\s*\d*$/i, '');
    
    if (cleanSuburb && cleanSuburb.length > 0) {
      return cleanSuburb;
    }
  }
  
  // Fallback: if only one part or special cases, try to extract meaningful location
  if (parts.length === 1) {
    // Single part address, remove numbers and common suffixes
    const cleaned = address.replace(/^\d+\s+/, '').replace(/\s+(street|st|road|rd|avenue|ave|drive|dr|lane|ln|court|ct|place|pl)$/i, '');
    if (cleaned && cleaned.length > 2) {
      return cleaned;
    }
  }
  
  return null;
};