$ErrorActionPreference = "Stop"

$workspace = Split-Path -Parent $PSScriptRoot
$outputPath = Join-Path $workspace "US-Industries-and-Blogs.docx"
$baseUrl = "https://callacy.com"

function Escape-Xml([string]$value) {
  return [System.Security.SecurityElement]::Escape($value)
}

$headerText = Get-Content (Join-Path $workspace "src/components/layout/public-header.tsx") -Raw
$industryBlock = [regex]::Match($headerText, 'const usIndustries: NavItem\[\] = \[(?<body>[\s\S]*?)\];').Groups['body'].Value
$industries = [regex]::Matches($industryBlock, 'name:\s*"(?<name>[^"]+)"\s*,\s*href:\s*"(?<href>[^"]+)"') | ForEach-Object {
  [pscustomobject]@{ Title = $_.Groups['name'].Value; Url = $baseUrl + $_.Groups['href'].Value }
}

$blogText = Get-Content (Join-Path $workspace "src/data/blog-posts.ts") -Raw
$blogs = [regex]::Matches($blogText, 'slug:\s*"(?<slug>[^"]+)"[\s\S]*?title:\s*"(?<title>[^"]+)"') | ForEach-Object {
  $slug = $_.Groups['slug'].Value
  if ($slug.StartsWith('/blog/')) {
    [pscustomobject]@{ Title = $_.Groups['title'].Value; Url = $baseUrl + $slug }
  }
}

$relationships = New-Object System.Collections.Generic.List[string]
$paragraphs = New-Object System.Collections.Generic.List[string]
$relationshipId = 1

function Add-Heading([string]$text, [int]$level) {
  $escaped = Escape-Xml $text
  $script:paragraphs.Add("<w:p><w:pPr><w:pStyle w:val=`"Heading$level`"/></w:pPr><w:r><w:t>$escaped</w:t></w:r></w:p>")
}

function Add-LinkedItem([string]$title, [string]$url) {
  $rid = "rId$script:relationshipId"
  $script:relationshipId++
  $escapedTitle = Escape-Xml $title
  $escapedUrl = Escape-Xml $url
  $script:relationships.Add("<Relationship Id=`"$rid`" Type=`"http://schemas.openxmlformats.org/officeDocument/2006/relationships/hyperlink`" Target=`"$escapedUrl`" TargetMode=`"External`"/>")
  $script:paragraphs.Add("<w:p><w:pPr><w:numPr><w:ilvl w:val=`"0`"/><w:numId w:val=`"1`"/></w:numPr></w:pPr><w:hyperlink r:id=`"$rid`" w:history=`"1`"><w:r><w:rPr><w:rStyle w:val=`"Hyperlink`"/></w:rPr><w:t>$escapedTitle</w:t></w:r></w:hyperlink><w:r><w:t xml:space=`"preserve`"> - $escapedUrl</w:t></w:r></w:p>")
}

Add-Heading "U.S. Industries and U.S. Blogs" 1
$paragraphs.Add("<w:p><w:r><w:t>Callacy U.S. website content list</w:t></w:r></w:p>")
Add-Heading "U.S. Industries ($($industries.Count))" 2
foreach ($item in $industries) { Add-LinkedItem $item.Title $item.Url }
Add-Heading "U.S. Blogs ($($blogs.Count))" 2
foreach ($item in $blogs) { Add-LinkedItem $item.Title $item.Url }

$contentTypes = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/><Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/><Override PartName="/word/numbering.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.numbering+xml"/></Types>'
$packageRels = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>'
$documentRels = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rIdStyles" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/><Relationship Id="rIdNumbering" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/numbering" Target="numbering.xml"/>' + ($relationships -join '') + '</Relationships>'
$styles = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:styles xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/><w:rPr><w:sz w:val="22"/></w:rPr></w:style><w:style w:type="paragraph" w:styleId="Heading1"><w:name w:val="heading 1"/><w:basedOn w:val="Normal"/><w:rPr><w:b/><w:sz w:val="36"/><w:color w:val="17365D"/></w:rPr></w:style><w:style w:type="paragraph" w:styleId="Heading2"><w:name w:val="heading 2"/><w:basedOn w:val="Normal"/><w:pPr><w:spacing w:before="280" w:after="120"/></w:pPr><w:rPr><w:b/><w:sz w:val="28"/><w:color w:val="2F5597"/></w:rPr></w:style><w:style w:type="character" w:styleId="Hyperlink"><w:name w:val="Hyperlink"/><w:rPr><w:color w:val="0563C1"/><w:u w:val="single"/></w:rPr></w:style></w:styles>'
$numbering = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:numbering xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:abstractNum w:abstractNumId="0"><w:multiLevelType w:val="singleLevel"/><w:lvl w:ilvl="0"><w:start w:val="1"/><w:numFmt w:val="decimal"/><w:lvlText w:val="%1."/><w:lvlJc w:val="right"/><w:pPr><w:tabs><w:tab w:val="num" w:pos="720"/></w:tabs><w:ind w:left="720" w:hanging="360"/></w:pPr></w:lvl></w:abstractNum><w:num w:numId="1"><w:abstractNumId w:val="0"/></w:num></w:numbering>'
$document = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><w:body>' + ($paragraphs -join '') + '<w:sectPr><w:pgSz w:w="12240" w:h="15840"/><w:pgMar w:top="1080" w:right="1080" w:bottom="1080" w:left="1080"/></w:sectPr></w:body></w:document>'

Add-Type -AssemblyName System.IO.Compression
$stream = [System.IO.File]::Open($outputPath, [System.IO.FileMode]::Create)
try {
  $archive = [System.IO.Compression.ZipArchive]::new($stream, [System.IO.Compression.ZipArchiveMode]::Create, $false)
  try {
    $parts = @{
      '[Content_Types].xml' = $contentTypes
      '_rels/.rels' = $packageRels
      'word/document.xml' = $document
      'word/styles.xml' = $styles
      'word/numbering.xml' = $numbering
      'word/_rels/document.xml.rels' = $documentRels
    }
    foreach ($part in $parts.GetEnumerator()) {
      $entry = $archive.CreateEntry($part.Key)
      $writer = [System.IO.StreamWriter]::new($entry.Open(), [System.Text.UTF8Encoding]::new($false))
      try { $writer.Write($part.Value) } finally { $writer.Dispose() }
    }
  } finally { $archive.Dispose() }
} finally { $stream.Dispose() }

Write-Output "Created $outputPath with $($industries.Count) industries and $($blogs.Count) blogs."
