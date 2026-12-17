const when = document.querySelector("#newWhen"),
  attachment = document.querySelector("#newAttachment"),
  status = document.querySelector("#scheduleStatus"),
  compare = document.querySelector("#compareText");
document.querySelector("#reschedule").onclick = () => {
  when.textContent = "Wednesday afternoon";
  attachment.textContent = "draft-v3.pdf";
  status.textContent = "Updated locally. The date moved; draft-v3.pdf stayed attached.";
  compare.textContent = "Tomorrow morning → Wednesday afternoon · attachment unchanged";
};
document.querySelector("#resetSchedule").onclick = () => {
  when.textContent = "Tomorrow morning";
  attachment.textContent = "draft-v3.pdf";
  status.textContent = "Showing the previous task again. The attachment remains draft-v3.pdf.";
  compare.textContent = "No date change · attachment unchanged";
};
