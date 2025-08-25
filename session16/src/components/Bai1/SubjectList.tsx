import React, { Component } from 'react'

export default class SubjectList extends Component {
    private subjects: string[] =["Toán","Văn","Anh","Hóa","Sinh"];
  render() {
    return (
      <div>
        <h1>Danh sách môn học</h1>
         <ul className="subject-list">
          {this.subjects.map((sub, idx) => (
            <li key={idx} className="subject-item">
              {sub}
            </li>
          ))}
        </ul>
      </div>
    )
  }
}
