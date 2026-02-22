
import re
import json

def parse_niche_list(file_path):
    with open(file_path, 'r', encoding='utf-8') as f:
        lines = f.readlines()

    categories = []
    current_category = None
    
    # Simple YMYL filter
    ymyl_keywords = ['loan', 'insurance', 'investment', 'legal advice', 'medical', 'financial advice', 'tax advice', 'mortgage']

    for line in lines:
        line = line.strip()
        if not line:
            continue
            
        # Match Roman Numeral headers: e.g. "CCXCVI. Jasa Gaya Hidup & Perawatan Barang Koleksi (Part 21)"
        header_match = re.match(r'^([IVXLCDM]+\.)\s+(.+)$', line)
        if header_match:
            cat_name = header_match.group(2).strip()
            # Clean up the name (remove (Part X))
            cat_name = re.sub(r'\(Part\s+\d+\)', '', cat_name).strip()
            current_category = {
                "name": cat_name,
                "tools": []
            }
            # Avoid adding duplicate category names if they are actually the same but parts
            existing_cat = next((c for c in categories if c['name'] == cat_name), None)
            if existing_cat:
                current_category = existing_cat
            else:
                categories.append(current_category)
            continue
            
        # Match tool items: e.g. "Retro Tech: Vintage cassette player head cleaning..."
        if current_category and ':' in line:
            tool_name, tool_desc = line.split(':', 1)
            tool_name = tool_name.strip()
            tool_desc = tool_desc.strip()
            
            # Filter AI banter
            if tool_name.lower().startswith('gemini said') or tool_name.lower().startswith('gue hajar'):
                continue
            
            # Filter YMYL
            if any(kw in tool_desc.lower() or kw in tool_name.lower() for kw in ymyl_keywords):
                continue
                
            # Deduplicate tools in the same category
            if not any(t['name'] == tool_name for t in current_category['tools']):
                current_category['tools'].append({
                    "name": tool_name,
                    "description": tool_desc
                })

    return categories

if __name__ == "__main__":
    niche_data = parse_niche_list('c:\\Users\\wcast\\Downloads\\sgtoolbox\\NICHE.LIST')
    with open('c:\\Users\\wcast\\Downloads\\sgtoolbox\\scripts\\niche_parsed.json', 'w', encoding='utf-8') as f:
        json.dump(niche_data, f, indent=2)
    print(f"Parsed {len(niche_data)} categories.")
