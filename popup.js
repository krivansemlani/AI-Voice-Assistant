document.addEventListener("DOMContentLoaded", () => {
  const startBtn = document.getElementById("start-btn");
  const output = document.getElementById("output");
  const screenshotEl = document.getElementById("screenshot");

  const OCR_SPACE_API_KEY = ''//Add OCR Space API Key
  const OPENROUTER_API_KEY = '' //Add OpenRouter API Key

  async function runCloudOCR(imageBase64) {
    const formData = new FormData();
    formData.append('base64Image', imageBase64);
    formData.append('language', 'eng');
    formData.append('isOverlayRequired', 'false');

    const response = await fetch('https://api.ocr.space/parse/image', {
      method: 'POST',
      headers: { 'apikey': OCR_SPACE_API_KEY },
      body: formData
    });

    const result = await response.json();
    if (result.IsErroredOnProcessing) {
      throw new Error(result.ErrorMessage || 'OCR.Space error');
    }
    return result.ParsedResults?.[0]?.ParsedText || '';
  }

  async function askOpenRouter(audioText, ocrText) {
    const prompt = `The user said: "${audioText}"
The question image contains: "${ocrText}"
Start your answer with a single sentence summary of the answer (e.g., 'The answer is C: the thickness of a sheet of paper.'), then provide step-by-step guidance. End your answer with a line that starts with 'Final Answer:' summarizing the answer in a few words.`;

    const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${OPENROUTER_API_KEY}`
      },
      body: JSON.stringify({
        model: 'meta-llama/llama-3-70b-instruct',
        messages: [
          { role: 'system', content: 'You are a helpful physics tutor for IGCSE students.' },
          { role: 'user', content: prompt }
        ],
        max_tokens: 500
      })
    });

    const data = await response.json();
    if (data.error) {
      throw new Error(data.error.message);
    }

    return data.choices?.[0]?.message?.content || '';
  }

  function escapeHTML(str) {
    return str.replace(/[&<>'"]/g, tag => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;'
    }[tag] || tag));
  }

  function showSpinner(show) {
    document.getElementById('spinner').style.display = show ? 'block' : 'none';
  }

  function showAIControls(show) {
    document.getElementById('ai-controls').style.display = show ? 'flex' : 'none';
  }

  const markedParse = window.marked?.parse || ((x) => escapeHTML(x));
  let lastAIAnswer = '';

  startBtn.onclick = () => {
    try {
      const recognition = new webkitSpeechRecognition();
      recognition.lang = "en-US";
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;

      recognition.start();
      output.innerHTML = "<em>🎤 Listening... Please speak.</em>";
      showSpinner(false);
      showAIControls(false);

      recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        let html = '';
        showSpinner(true);

        // Capture screenshot
        chrome.tabs.captureVisibleTab(null, { format: "png" }, async (imageUri) => {
          if (chrome.runtime.lastError) {
            html += `<div class='section error'>❌ Screenshot failed: ${escapeHTML(chrome.runtime.lastError.message)}</div>`;
            document.getElementById('output').innerHTML = html;
            showSpinner(false);
          } else {
            // Run OCR using OCR.Space
            try {
              const ocrText = await runCloudOCR(imageUri);
              showSpinner(true);
              // Immediately send to AI
              try {
                const aiResponse = await askOpenRouter(transcript, ocrText);
                let formattedAI = markedParse(aiResponse || '');
                // Extract summary: first sentence only
                let summary = '';
                let details = '';
                const plainText = aiResponse || '';
                const firstSentenceMatch = plainText.match(/^(.*?\.)\s/);
                if (firstSentenceMatch) {
                  summary = firstSentenceMatch[1];
                  details = markedParse(plainText.replace(summary, '').trim());
                } else {
                  summary = 'AI could not generate a summary.';
                  details = formattedAI;
                }
                // Highlight 'Final Answer:'
                details = details.replace(/(<p>)?(Final Answer:|\*\*Final Answer:\*\*)(.*?)(<\/p>)?/gi, function(_, p1, p2, rest, p4) {
                  return `<div class='final-answer'>✅ <strong>Final Answer:</strong>${rest.trim()}</div>`;
                });
                // If details are long, show only summary and a show more button
                let showMore = false;
                const plainDetails = details.replace(/<[^>]+>/g, '');
                if (plainDetails.length > 400) showMore = true;
                html += `<div class='summary-card'>${summary}</div>`;
                if (showMore) {
                  html += `<button class='show-more-btn' id='show-more-btn'>Show more</button>`;
                  html += `<div class='section ai-hint' id='ai-hint-section' style='max-height: 0; overflow: hidden; padding: 0; margin: 0;'>${details}</div>`;
                } else {
                  html += `<div class='section ai-hint'>${details}</div>`;
                }
                document.getElementById('output').innerHTML = html;
                showAIControls(true);
                showSpinner(false);
                // Show more/less logic
                if (showMore) {
                  const btn = document.getElementById('show-more-btn');
                  const section = document.getElementById('ai-hint-section');
                  let expanded = false;
                  btn.onclick = () => {
                    expanded = !expanded;
                    if (expanded) {
                      section.style.maxHeight = '';
                      section.style.overflow = '';
                      section.style.padding = '';
                      section.style.margin = '';
                      btn.textContent = 'Show less';
                    } else {
                      section.style.maxHeight = '0';
                      section.style.overflow = 'hidden';
                      section.style.padding = '0';
                      section.style.margin = '0';
                      btn.textContent = 'Show more';
                    }
                  };
                }
              } catch (err) {
                html += `<div class='section error'>❌ OpenRouter failed: ${escapeHTML(err.message)}</div>`;
                document.getElementById('output').innerHTML = html;
                showAIControls(false);
                showSpinner(false);
              }
            } catch (err) {
              html += `<div class='section error'>❌ OCR failed: ${escapeHTML(err.message)}</div>`;
              document.getElementById('output').innerHTML = html;
              showAIControls(false);
              showSpinner(false);
            }
          }
        });
      };

      recognition.onerror = (event) => {
        output.innerHTML = `<div class='section error'>❌ Mic Error: ${escapeHTML(event.error)}</div>`;
        showSpinner(false);
      };
    } catch (e) {
      output.innerHTML = `<div class='section error'>⚠️ Mic access blocked: ${escapeHTML(e.message)}</div>`;
      showSpinner(false);
    }
  };

  // Copy button
  const copyBtn = document.getElementById('copy-btn');
  copyBtn.onclick = () => {
    if (lastAIAnswer) {
      navigator.clipboard.writeText(lastAIAnswer).then(() => {
        copyBtn.textContent = 'Copied!';
        setTimeout(() => { copyBtn.textContent = 'Copy Answer'; }, 1500);
      });
    }
  };

  // Feedback buttons
  const thumbsUp = document.getElementById('thumbs-up');
  const thumbsDown = document.getElementById('thumbs-down');
  thumbsUp.onclick = () => {
    thumbsUp.style.background = '#b2dfdb';
    thumbsDown.style.background = '';
  };
  thumbsDown.onclick = () => {
    thumbsDown.style.background = '#ffeaea';
    thumbsUp.style.background = '';
  };
});
