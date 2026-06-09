import { useEffect, useState } from 'react'

export default function IssueList({ sessionToken }) {

	let [issues, setIssues] = useState([])
	console.log(issues)

	useEffect(() => {
		const APIPost = async () => {
			try {
				const url = "http://localhost:4000/issues"
				const res = await fetch(url, {
					method: "GET",
					headers: new Headers({
						"Content-Type": "application/json",
						"authorization": sessionToken
					})
				})

				const data = await res.json()
				setIssues(data)

			} catch (err) {
				console.log(err)
			}
		}

		APIPost()
	}, [sessionToken])


	const renderData = () => {
		return !issues ? "Loading" : issues.map((issue) =>
		(<div key={issue.id}>
			<h4>{issue.title}</h4>
			<p>{issue.description}</p>
			<p>{issue.category}</p>
			<p>{issue.status}</p>
		</div>)
		)
	}


	return (
		<div>{renderData()}</div>
	)
}
