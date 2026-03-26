import React from "react";
import IssueTable from "./IssueTable";
import IssueAdd from "./IssueAdd";
import IssueFilter from "./IssueFilter";

class IssueList extends React.Component {
  constructor() {
    super();
    this.state = {
      issues: [
        {
          id: 1,
          title: "Error in console",
          owner: "Ravan",
          status: "New",
          created: new Date(),
          effort: 5,
          due: null,
        },
      ],
    };
  }

  // Add Issue
  addIssue = (issue) => {
    issue.id = this.state.issues.length + 1;
    issue.created = new Date();

    this.setState({ issues: [...this.state.issues, issue] });
  };

  // Delete Issue
  deleteIssue = (id) => {
    this.setState({
      issues: this.state.issues.filter((i) => i.id !== id),
    });
  };

  render() {
    return (
      <>
        <h1>Issue Tracker</h1>
        <IssueFilter />
        <IssueTable issues={this.state.issues} deleteIssue={this.deleteIssue} />
        <IssueAdd addIssue={this.addIssue} />
      </>
    );
  }
}

export default IssueList;