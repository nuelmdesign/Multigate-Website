/* One list of links for the footer, matching the navigation menu item for item. */
window.PF_FOOT = [
  ['Solutions', [['Treasury and Trade OS', 'treasury.html'], ['Vendor financing', 'vendorfinancing.html'], ['Pay in and payouts', 'paymentsandpayouts.html']]],
  ['Use cases', [['Corporates', 'corporates.html'], ['Financiers', 'financiers.html'], ['Banks', 'banks.html'], ['Fintechs', 'fintechs.html']]],
  ['Network', [['Network', 'network.html']]],
  ['Company', [['About us', 'about.html'], ['Careers', 'careers.html'], ['Leadership', 'about.html#crew'], ['Licences and Regulations', 'licences.html']]],
  ['Resources', [['News and Insights', 'blog.html'], ['API', '#']]],
  ['Get started', [['Book a Review', '#'], ['Sign In', '#']]]
];
window.PF_href = function (label) {
  for (var i = 0; i < window.PF_FOOT.length; i++) for (var j = 0; j < window.PF_FOOT[i][1].length; j++) if (window.PF_FOOT[i][1][j][0] === label) return window.PF_FOOT[i][1][j][1];
  return '#';
};
/* desktop footer columns, six across */
window.PF_footCols = function () {
  return '<div class="pf2-row">' + window.PF_FOOT.map(function (g) {
    return '<div class="pf-fc pf2-c"><div class="pf2-g"><h5>' + g[0] + '</h5>' + g[1].map(function (l) { return '<a href="' + l[1] + '">' + l[0] + '</a>'; }).join('') + '</div></div>';
  }).join('') + '</div>';
};
