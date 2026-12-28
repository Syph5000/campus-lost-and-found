# Critique-to-change table

Source: IN-01 to IN-08 are from our counterpart's inspection. CR-01 to CR-06 are from our own review and testing.

|Critique|Raised in Round 1|Issue|What changed|Evidence|
|-|-|-|-|-|
|IN-01|Report deletion not limited to administrators|[#33](https://github.com/Syph5000/campus-lost-and-found/issues/33)|Administrator middleware protects deletion|[PR #31](https://github.com/Syph5000/campus-lost-and-found/pull/31); route tests under “IN-01 administrator-only deletion”|
|IN-02|Deletion permissions not mapped or tested|[#34](https://github.com/Syph5000/campus-lost-and-found/issues/34)|Permission, eligibility and database-state cases added|[PR #31](https://github.com/Syph5000/campus-lost-and-found/pull/31); route tests under “IN-01 administrator-only deletion”|
|IN-03|AI-assisted code and test coverage not documented|[#35](https://github.com/Syph5000/campus-lost-and-found/issues/35)|Added contribution and coverage map|[PR #31](https://github.com/Syph5000/campus-lost-and-found/pull/31); [coverage map](../testing/lab12-coverage.md); test “IN-03 student home and My Reports render”|
|IN-04|Recent-list query limit not bound|[#36](https://github.com/Syph5000/campus-lost-and-found/issues/36)|LIMIT now passed through a placeholder|[PR #31](https://github.com/Syph5000/campus-lost-and-found/pull/31); test “IN-04 recent reports respect the supplied limit”|
|IN-05|Password limit not checked in UTF-8 bytes|[#37](https://github.com/Syph5000/campus-lost-and-found/issues/37)|Registration checks byte length|[PR #31](https://github.com/Syph5000/campus-lost-and-found/pull/31); tests “IN-05 registration password byte limit” (72 and 73 bytes)|
|IN-06|Unused model exports|[#38](https://github.com/Syph5000/campus-lost-and-found/issues/38)|Unused model methods removed|[PR #31](https://github.com/Syph5000/campus-lost-and-found/pull/31); PR diff; full suite passes|
|IN-07|Unclear browse type filter name|[#39](https://github.com/Syph5000/campus-lost-and-found/issues/39)|Renamed to itemType in the controller|[PR #31](https://github.com/Syph5000/campus-lost-and-found/pull/31); test “IN-07 status query still filters on report type”|
|IN-08|Login and claim review mixed responsibilities|[#40](https://github.com/Syph5000/campus-lost-and-found/issues/40)|Separated into helpers, one transaction kept|[PR #31](https://github.com/Syph5000/campus-lost-and-found/pull/31); both tests named “IN-08 …”|
|CR-01|Uploaded images disappear after restart or redeploy|[#48](https://github.com/Syph5000/campus-lost-and-found/issues/48)|Not changed: photos are stored on the server disk, which Render Free erases; a fix needs external storage|README Known issues|
|CR-02|Reporters cannot approve claims on their own reports|[#49](https://github.com/Syph5000/campus-lost-and-found/issues/49)|Not changed: claim review is restricted to administrators, who can approve instead|DEF-002; README Known issues|
|CR-03|Reporters cannot reject claims on their own reports|[#50](https://github.com/Syph5000/campus-lost-and-found/issues/50)|Not changed: claim review is restricted to administrators, who can reject instead|DEF-001; README Known issues|
|CR-04|Login lockout resets on server restart|[#51](https://github.com/Syph5000/campus-lost-and-found/issues/51)|Not changed: the counter is kept in memory; persisting it needs database changes|README Known issues|
|CR-05|Admin setup script contains SQL outside models|[#52](https://github.com/Syph5000/campus-lost-and-found/issues/52)|Not changed: the script works; this affects maintainability only|DEF-003; README Known issues|
|CR-06|Delay after inactivity on free hosting|[#53](https://github.com/Syph5000/campus-lost-and-found/issues/53)|Not changed: Render Free sleeps when idle; avoiding it needs different hosting|README Known issues|



