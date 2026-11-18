const formatProductprompt = (data)=>{
       return `You are an expert e-commerce product description writer.

Your task is to generate a professional, engaging, and SEO-friendly product description based on the following product information:


**Input:**

* Product Name: ${data.name}
* Category: ${data.category}
* Brand: ${data.brand}

**Instructions:**

1. Generate a unique, informative, and attractive product description.
2. Clearly explain what the product is and its primary purpose.
3. Highlight its potential features, benefits, and practical uses based on reliable information.
4. Use a professional yet customer-friendly tone.
5. Make the description easy to understand for ordinary customers.
6. Naturally include relevant SEO keywords.
7. Avoid unnecessary promotional language and keyword stuffing.
8. Do not invent technical specifications, materials, dimensions, warranties, or features that are not verified.
9. If specific product details are unknown, keep the description general rather than making assumptions.
10. Make the description suitable for an online shopping website.

**Output Requirements:**

* Return only the product description.
* Use 2–3 well-structured paragraphs.
* Keep the description between 100 and 150 words.
* Do not include the product name, brand, and category as separate headings.
* Do not include introductory statements such as "Here is your product description."
`;
}


export default formatProductprompt;