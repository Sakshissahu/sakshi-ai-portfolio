# Customization notes

## First edits to make

### Contact details

- Update `VITE_CONTACT_EMAIL` in `.env`.
- Confirm the LinkedIn and GitHub profile URLs in `index.html`.
- Replace `public/Sakshi_Sahu_AI_ML_Resume.pdf` whenever the resume changes.

### Project content

Each project is an `<article class="project-card">` in `index.html`. For every
project, update:

- category and status;
- title and problem statement;
- final outcome or validated metric;
- technologies in the tag list;
- any confidential company details before publishing.

### Experience and resume

The Experience, Skills, and Resume panels are grouped near the end of
`index.html`. Update dates, responsibilities, education, and years of
experience there. The print stylesheet in `src/styles.css` turns these panels
into a compact printable resume.

## Visual system

The color palette is controlled by variables at the top of `src/styles.css`:

```css
--ink: #0a0a0b;
--paper: #f3f1ea;
--acid: #d8ff5f;
--violet: #957dff;
```

Change these four values first when adapting the visual direction. Keep strong
contrast between `--ink`, `--paper`, and `--acid` for readability.

## Adding a project

Duplicate one complete project `<article>`, increment its visible number, and
replace its content. Reuse one of the existing visual classes or create a new
project visual in `src/styles.css`. Keep the portfolio to four or five strongest
projects rather than listing every experiment.

## Deployment checklist

- Run `npm run build` successfully.
- Test navigation and email link on a phone.
- Replace every placeholder.
- Confirm that project details are approved for public sharing.
- Add a final public URL to `VITE_SITE_URL`.
- Add a custom domain only after the first deployment is stable.
