import { useState } from "react";

function InterviewForm({
  onSubmit
}) {
  const [form, setForm] =
    useState({
      interviewDate: "",
      mode: "Online",
      meetingLink: "",
      remarks: ""
    });

  const handleChange = e => {
    setForm({
      ...form,
      [e.target.name]:
        e.target.value
    });
  };

  const handleSubmit = e => {
    e.preventDefault();

    onSubmit(form);

    setForm({
      interviewDate: "",
      mode: "Online",
      meetingLink: "",
      remarks: ""
    });
  };

  return (
    <form
      onSubmit={
        handleSubmit
      }
      className="card"
    >
      <h3>
        Schedule Interview
      </h3>

      <input
        type="datetime-local"
        name="interviewDate"
        value={
          form.interviewDate
        }
        onChange={
          handleChange
        }
        required
      />

      <select
        name="mode"
        value={form.mode}
        onChange={
          handleChange
        }
      >
        <option>
          Online
        </option>

        <option>
          Offline
        </option>
      </select>

      <input
        type="text"
        name="meetingLink"
        placeholder="Meeting Link"
        value={
          form.meetingLink
        }
        onChange={
          handleChange
        }
      />

      <textarea
        name="remarks"
        placeholder="Remarks"
        value={
          form.remarks
        }
        onChange={
          handleChange
        }
      />

      <button type="submit">
        Schedule
      </button>
    </form>
  );
}

export default InterviewForm;