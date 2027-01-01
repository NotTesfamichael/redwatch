# Templates

Write your own text with `--notification-template`, in the language of Go's `text/template`. It may be the text itself or the path of a file.

```sh
redwatch --notification-report --notification-template /template.txt
```

<div v-pre>

```
{{range .Report.Updated}}{{.Name}}: {{.CurrentImageID.ShortID}} to {{.LatestImageID.ShortID}}
{{end}}{{range .Report.Failed}}{{.Name}} failed: {{.Error}}
{{end}}
```

</div>

The template is tried when Redwatch starts, and a mistake stops it with a message. When the result is blank, nothing is sent.

## With the report

`--notification-report` gives the template the whole session.

| Name | What it is |
|---|---|
| `.Title`, `.Host` | The title, and the name of the machine |
| `.Report.Updated`, `.Failed`, `.Stale`, `.Skipped`, `.Fresh` | Containers by what happened to them |
| `.Report.Scanned`, `.Report.All` | Those looked at, and all |
| `.Entries` | The lines of news, as below |

Each container has `.ID`, `.Name`, `.ImageName`, `.CurrentImageID`, `.LatestImageID`, `.State` and `.Error`. `Stale` means a newer image exists and was left alone.

## Without it

The template gets a list with one item per container that was updated, has an update or failed. Each has `.Message`, `.Level` and `.Time`.

<div v-pre>

```
{{range .}}{{.Message}}
{{end}}
```

</div>

## Functions

`and` `or` `not` `eq` `ne` `lt` `le` `gt` `ge` `len` `index` `slice` `print` `printf` `println` `html` `urlquery` `ToUpper` `ToLower` `ToJSON` `Title`

## Ready-made ones

| Name | Gives |
|---|---|
| `default` | The usual text |
| `json.v1` | The report as JSON |
| `porcelain.v1.summary-no-log` | One line per container |

## What is not there

`define`, `block`, `break` and `continue`, and methods with arguments, such as `.Time.Format`.
