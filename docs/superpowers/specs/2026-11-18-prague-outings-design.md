# Prague outings initial design

A local guide for discovering Prague through food, culture, history, and art. One run starts when Ruby gives Codex an outing request. It can be as specific as “three hours for Czech art and lunch” or as open as “plan a free day in Prague.” A date, exact hours, and named venues are optional. The guide can be used before Ruby has her class schedule.

1. **Human.** Give Codex one Prague outing request and ask it to follow the research skill.
2. **Agent.** Search public sources, select a must-see, and draft a paced itinerary around it. Use Ruby’s preferences and respect any limits in the request. Link the sources, flag details to confirm, and show any assumptions. Report a research gap when a recommendation cannot be supported.
3. **Human.** Review the result for fit and accuracy. Mark it Shortlisted or Passed.
4. **Program.** Save the original request and the agent’s output together under `ps5/examples/<id>/`, along with the review decision. The local guide displays the saved results and can filter to the shortlist.

The agent handles discovery and judgment. The program handles saving and displaying results. A saved output is a snapshot of what the agent returned, including gaps. Subsequent runs use new IDs so there is a record of each result. The guide runs on Ruby’s laptop, with web research performed through Codex.

To evaluate the workflow, Ruby will give it at least ten genuine requests spanning focused outings and open-ended days. She will compare the results with her interests and constraints and check source support. Possible questions include whether a plan leaves enough museum time, whether a proposed meal and walking time fit, and whether a date-specific recommendation was checked. Any change to the diagram or skill prompted by a run will depend on what Ruby notices or chooses.
