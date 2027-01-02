# Contributing to loop.fun

We collect stories from people running agentic loops so we can learn from each other. A few ground rules keep that useful and safe.

## Ground rules

1. **Failures are welcome.** A loop that didn't work, and why, teaches as much as a success story.
2. **No secrets.** Leave out API keys, tokens, internal hostnames, customer data and proprietary code.
3. **Tell your own story.** Don't share other people's details or private conversations without their OK. If you're summarizing someone else's public write-up, link to it.
4. **Disclose interests.** If you work for, sell or invest in a tool you write about, say so.
5. **Be specific.** "The judge accepted a summary saying tests passed when they hadn't run" beats "verification was flaky". Rough numbers are fine; say they're rough.
6. **Link your sources** for any claim that isn't your own experience.

## Ways to contribute

- **Share a field report:** use the "Share your story" button on [loop.fun/guide/field-reports](https://loop.fun/guide/field-reports). It opens a [short form on GitHub](https://github.com/elmariachi111/loopfun/issues/new?template=field-report.yml): what you set up, what happened, what it cost. The maintainers may ask a question in the issue, then turn good reports into a page with your name on it.
- **Write the page yourself:** open a pull request that adds a file to `content/guide/field-reports/`, with `title`, `description`, `icon`, `status: evergreen`, `author` and `harness` in the frontmatter. The case file template in [brand/STYLEGUIDE.md](brand/STYLEGUIDE.md) (section 8) is a good outline. Leave out `caseFile: true`: it marks stories the maintainers retell from public sources.
- **Report a gap or an error:** use "Open an issue" at the bottom of any page. One sentence and a source link is enough.
- **Fix or extend a page:** use "Send a pull request" at the bottom of any page.
- **Using an agent?** Agent-drafted issues and pull requests are welcome if you've read them, checked the sources and agreed to post them. [AGENTS.md](AGENTS.md) has the writing rules.
- **Star the repo** if the guide helped you. It's how others find it.

## License

By contributing, you agree that your contribution is published under [CC BY 4.0](LICENSE), so others can share and build on it with credit.
