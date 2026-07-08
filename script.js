const samples = [
  "Tạo form đăng nhập bằng HTML, CSS và JavaScript. Có ô email, mật khẩu, nút đăng nhập và kiểm tra dữ liệu nhập.",
  "Tạo Todo List bằng JavaScript. Có thêm việc, xóa việc, đánh dấu hoàn thành và lưu dữ liệu trên trình duyệt.",
  "Tạo trang giới thiệu sinh viên ngành Công nghệ thông tin, có phần kỹ năng, dự án và liên hệ."
];

const agents = [
  {
    name: "RequirementAgent",
    run: (input) => `Phân tích yêu cầu: ${shorten(input)}. Xác định chức năng chính, dữ liệu nhập và kết quả cần trả về.`
  },
  {
    name: "CodeAgent",
    run: () => "Đề xuất code mẫu theo hướng đơn giản, dễ chạy bằng trình duyệt, không cần backend."
  },
  {
    name: "ReviewAgent",
    run: () => "Kiểm tra logic: cần validate input, thông báo lỗi rõ ràng và không để giao diện bị treo."
  },
  {
    name: "SecurityAgent",
    run: () => "Cảnh báo: không lưu mật khẩu thật ở frontend, không hard-code API key, cần xử lý input cẩn thận."
  },
  {
    name: "ExplainAgent",
    run: () => "Giải thích cho sinh viên: mỗi agent chỉ đảm nhiệm một vai trò để kết quả dễ kiểm soát hơn."
  }
];

const requirementEl = document.getElementById("requirement");
const runBtn = document.getElementById("runBtn");
const sampleBtn = document.getElementById("sampleBtn");
const summaryEl = document.getElementById("summary");
const agentsEl = document.getElementById("agents");
const codeOutput = document.getElementById("codeOutput");
const copyBtn = document.getElementById("copyBtn");

let sampleIndex = 0;

function shorten(text) {
  return text.length > 90 ? text.slice(0, 90) + "..." : text;
}

function buildCode(input) {
  const isTodo = input.toLowerCase().includes("todo") || input.toLowerCase().includes("việc");

  if (isTodo) {
    return `// Todo List demo - sinh bởi CodeAgent
const input = document.querySelector('#taskInput');
const list = document.querySelector('#taskList');

function addTask() {
  if (!input.value.trim()) {
    alert('Vui lòng nhập công việc');
    return;
  }

  const li = document.createElement('li');
  li.textContent = input.value;
  li.onclick = () => li.classList.toggle('done');

  const removeBtn = document.createElement('button');
  removeBtn.textContent = 'Xóa';
  removeBtn.onclick = () => li.remove();

  li.appendChild(removeBtn);
  list.appendChild(li);
  input.value = '';
}`;
  }

  return `// Login form demo - sinh bởi CodeAgent
function handleLogin(event) {
  event.preventDefault();

  const email = document.querySelector('#email').value.trim();
  const password = document.querySelector('#password').value.trim();

  if (!email || !password) {
    alert('Vui lòng nhập đầy đủ email và mật khẩu');
    return;
  }

  if (!email.includes('@')) {
    alert('Email chưa đúng định dạng');
    return;
  }

  // Demo frontend: không xử lý đăng nhập thật ở đây.
  alert('Dữ liệu hợp lệ. Có thể gửi lên backend để xác thực.');
}`;
}

function runSimulation() {
  const input = requirementEl.value.trim();

  if (!input) {
    alert("Vui lòng nhập yêu cầu trước khi chạy.");
    return;
  }

  const results = agents.map(agent => ({
    name: agent.name,
    message: agent.run(input)
  }));

  summaryEl.innerHTML = `
    <strong>Quy trình xử lý gồm ${results.length} agent.</strong><br>
    Yêu cầu được phân tích, sinh code, review logic, kiểm tra bảo mật và giải thích lại cho người học.
    Đây là demo mô phỏng để trình bày tư duy AI Agent mà không cần API thật.
  `;

  agentsEl.innerHTML = results.map(result => `
    <article class="agent-card">
      <strong>${result.name}</strong>
      <p>${result.message}</p>
    </article>
  `).join("");

  codeOutput.textContent = buildCode(input);
  localStorage.setItem("lastRequirement", input);
}

runBtn.addEventListener("click", runSimulation);

sampleBtn.addEventListener("click", () => {
  sampleIndex = (sampleIndex + 1) % samples.length;
  requirementEl.value = samples[sampleIndex];
});

copyBtn.addEventListener("click", async () => {
  await navigator.clipboard.writeText(codeOutput.textContent);
  copyBtn.textContent = "Đã copy";
  setTimeout(() => (copyBtn.textContent = "Copy code"), 1200);
});

const saved = localStorage.getItem("lastRequirement");
if (saved) requirementEl.value = saved;
