import React from 'react'
import { marked } from 'marked'
import Link from 'next/link'

export default function SaWork({ content }) {

	return (
		<section>
            <div className="container py-3 py-lg-5 px-4 px-md-0 mb-5">
                <h1 className="fw-bold my-5">Working in South Africa</h1>
                <article className="sawork-article" lang="en">
                    <div dangerouslySetInnerHTML={{ __html: marked(content) }} />
                </article>
                <div className="w-100 d-flex flex-wrap justify-content-center">
                    <div className="hover-button">
                        <Link href="https://www.dpsa.gov.za/newsroom/psvc/" className="mx-5">
                            <a role="button" className="btn btn-lg btn-primary gradient-background text-white mt-4 mx-3" target="_blank">Government Jobs</a>
                        </Link>
                    </div>
                    <div className="hover-button">
                        <Link href="https://ngopulse.net/" className="mx-5">
                            <a role="button" className="btn btn-lg btn-primary gradient-background text-white mt-4 mx-3" target="_blank">NGO Pulse</a>
                        </Link>
                    </div>
                    <div className="hover-button">
                        <Link href="https://hpcsaonline.custhelp.com/app/answers/detail/a_id/117/kw/foreign%20qualification" className="mx-5">
                            <a role="button" className="btn btn-lg btn-primary gradient-background text-white mt-4 mx-3" target="_blank">Info for Foreign Grads</a>
                        </Link>
                    </div>
                </div>
            </div>

            {/* Justified text for this section only. The :global part is needed because the text is injected from markdown. */}
            <style jsx>{`
                .sawork-article :global(p),
                .sawork-article :global(li) {
                    text-align: justify;
                    hyphens: auto;
                    -webkit-hyphens: auto;
                }
            `}</style>
        </section>
	)
}
