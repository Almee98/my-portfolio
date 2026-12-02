import Article from "./article";
import { getArticles } from "../../data/articles";
import { ArrowRight } from "../../widgets/arrow-right";

export default async function Articles() {
  const articles = await getArticles();

  if (articles.length === 0) {
    return (
      <p className="px-4 text-sm text-slate-400">
        Articles are temporarily unavailable.
      </p>
    );
  }

  return (
    <div>
      {articles.map((article) => (
        <Article
          key={article.link}
          {...article}
        />
      ))}

      <div className="mt-6">
        <a
          href="https://medium.com/@almee6198"
          target="_blank"
          rel="noreferrer noopener"
          className="inline-flex items-center group text-[#5CEAD4] hover:text-white transition-colors duration-300 font-medium"
        >
          <span>View All Articles</span>
          <ArrowRight className="inline-block pl-2 group-hover:translate-x-2 transition-transform duration-300" />
        </a>
      </div>
    </div>
  );
}
