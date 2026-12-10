---
---
# hello!

it's a new site. more content coming soon.

## solutions manuals

below are the solution manuals i have created for various textbooks. clicking the GitHub icon will take you to the source repository for each manual. feel free to read, explore, and use them as needed, and i hope you find them helpful!

<div class="card-grid">
{%- for m in site.data.manuals %}
  <div class="card card--doc">
    <a class="card__title card__link" href="{{ m.pdf }}">{{ m.author }} <i>{{ m.title }}</i></a>
    <span class="card__meta">{{ m.edition }} &middot; view solutions &middot; <a class="card__repo" href="{{ m.repo }}" aria-label="Source on GitHub" title="Source on GitHub"></a></span>
  </div>
{%- endfor %}
</div>
