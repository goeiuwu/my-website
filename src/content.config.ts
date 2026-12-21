---
import Layout from '~/layouts/PageLayout.astro';

const metadata = {
  title: 'Contact & Wholesale Inquiry — Kanso Goods',
  ignoreTitleTemplate: true,
};
---

<Layout metadata={metadata}>
  <section class="py-16 md:py-24 bg-[#FAF6F0]">
    <div class="max-w-4xl mx-auto px-4 sm:px-6">
      <div class="text-center max-w-2xl mx-auto mb-12">
        <p class="text-xs font-bold tracking-widest uppercase text-[#92400e]">Wholesale &amp; B2B Support</p>
        <h1 class="text-3xl md:text-5xl font-serif font-bold text-stone-900 mt-2">
          Request Catalog &amp; Price List
        </h1>
        <p class="mt-4 text-base text-stone-600">
          Browse 300+ DIY Book Nooks, miniature houses, and 3D wooden puzzles. Tell us your store type and target market—we reply to wholesale inquiries within 12–24 hours.
        </p>
      </div>

      <!-- 3 个核心联系方式与贸易条款卡片 -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <div class="bg-white rounded-2xl p-6 shadow-sm border border-amber-900/10">
          <div class="text-2xl mb-3">✉️</div>
          <h3 class="font-bold text-stone-900 text-lg">Wholesale &amp; Quotation Email</h3>
          <p class="mt-2">
            <a href="mailto:info@kansogoods.com" class="font-semibold text-[#92400e] underline">
              info@kansogoods.com
            </a>
          </p>
          <p class="mt-1.5 text-sm text-stone-500">
            Email us for our 300+ SKU digital catalog and tiered EXW/FOB price list.
          </p>
        </div>

        <div class="bg-white rounded-2xl p-6 shadow-sm border border-amber-900/10">
          <div class="text-2xl mb-3">📦</div>
          <h3 class="font-bold text-stone-900 text-lg">1-Carton Mixed MOQ</h3>
          <p class="mt-2 text-sm text-stone-600">
            Start from <strong>1 mixed carton</strong> across 300+ designs with neutral, retail-ready English packaging for low-risk store testing.
          </p>
        </div>

        <div class="bg-white rounded-2xl p-6 shadow-sm border border-amber-900/10">
          <div class="text-2xl mb-3">🚚</div>
          <h3 class="font-bold text-stone-900 text-lg">EXW &amp; FOB Shenzhen</h3>
          <p class="mt-2 text-sm text-stone-600">
            Clear quotes under <strong>EXW or FOB Shenzhen</strong>. Dispatches in 3–7 business days via your forwarder or our partnered air/sea freight channels.
          </p>
        </div>
      </div>

      <!-- 在线询盘表单 -->
      <div class="bg-white rounded-3xl shadow-xl border border-amber-900/10 p-8 md:p-12">
        <form action="https://api.web3forms.com/submit" method="POST" class="space-y-5">
          <input type="hidden" name="access_key" value="8dfb5b66-c7b7-4c72-83db-b36d3817da76" />
          <input type="hidden" name="subject" value="New Contact Page Inquiry - Kanso Goods" />
          <input type="hidden" name="from_name" value="Kanso Goods Website" />
          <input type="checkbox" name="botcheck" class="hidden" tabindex="-1" autocomplete="off" />

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label for="contact-name" class="block text-sm font-medium text-stone-700 mb-1.5">Your Name *</label>
              <input
                id="contact-name"
                type="text"
                name="name"
                required
                placeholder="e.g. Sarah Jenkins"
                class="w-full rounded-xl border border-stone-300 px-4 py-3 text-stone-900 focus:border-[#92400e] focus:outline-none"
              />
            </div>
            <div>
              <label for="contact-email" class="block text-sm font-medium text-stone-700 mb-1.5">Business Email *</label>
              <input
                id="contact-email"
                type="email"
                name="email"
                required
                placeholder="sarah@yourstore.com"
                class="w-full rounded-xl border border-stone-300 px-4 py-3 text-stone-900 focus:border-[#92400e] focus:outline-none"
              />
            </div>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label for="contact-company" class="block text-sm font-medium text-stone-700 mb-1.5">Company / Store Name *</label>
              <input
                id="contact-company"
                type="text"
                name="company"
                required
                placeholder="e.g. Maple Leaf Bookstore"
                class="w-full rounded-xl border border-stone-300 px-4 py-3 text-stone-900 focus:border-[#92400e] focus:outline-none"
              />
            </div>
            <div>
              <label for="contact-country" class="block text-sm font-medium text-stone-700 mb-1.5">Country / Region *</label>
              <input
                id="contact-country"
                type="text"
                name="country"
                required
                placeholder="e.g. USA / UK / Australia / Japan"
                class="w-full rounded-xl border border-stone-300 px-4 py-3 text-stone-900 focus:border-[#92400e] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label for="contact-message" class="block text-sm font-medium text-stone-700 mb-1.5">Message / Interested Series</label>
            <textarea
              id="contact-message"
              name="message"
              rows="3"
              placeholder="Tell us your store type (bookstore, gift or craft shop), interested models, or request our full EXW/FOB price sheet..."
              class="w-full rounded-xl border border-stone-300 px-4 py-3 text-stone-900 focus:border-[#92400e] focus:outline-none"
            ></textarea>
          </div>

          <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-2">
            <button
              type="submit"
              class="w-full sm:w-auto px-8 py-3.5 rounded-full bg-[#8B4513] hover:bg-[#6F360E] text-white font-semibold shadow-md transition-colors cursor-pointer"
            >
              Send Wholesale Inquiry
            </button>
            <p class="text-xs text-stone-500">
              Prefer direct email? Write to <a href="mailto:info@kansogoods.com" class="font-medium text-[#92400e] underline">info@kansogoods.com</a>
            </p>
          </div>
        </form>
      </div>

      <!-- 法定公司信息与社媒背调卡片 -->
      <div class="mt-10 bg-white/80 rounded-2xl p-6 md:p-8 border border-amber-900/10 text-sm text-stone-600">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
          <div class="space-y-1.5">
            <p class="text-xs font-bold tracking-widest uppercase text-[#92400e]">Company &amp; Supply Chain</p>
            <p class="font-bold text-stone-900 text-base">SHENZHEN KANSO CREATIVE CO., LTD.</p>
            <p><strong>Office:</strong> Futian District, Shenzhen, Guangdong, China</p>
            <p><strong>Production Base:</strong> Partner Manufacturing Facilities in Dongguan, Guangdong</p>
          </div>
          <div class="space-y-2 md:text-right">
            <p class="text-xs font-bold tracking-widest uppercase text-[#92400e]">Official B2B Channels</p>
            <p class="text-stone-600">View lighting demos, factory QC updates &amp; new arrivals:</p>
            <div class="flex md:justify-end gap-4 pt-1 font-semibold text-[#92400e]">
              <a
                href="https://www.facebook.com/kansogoods"
                target="_blank"
                rel="noopener noreferrer"
                class="underline hover:text-[#6F360E]"
              >
                Facebook (@KansoGoods)
              </a>
              <span class="text-stone-300">|</span>
              <a
                href="https://www.instagram.com/kansogoods_/"
                target="_blank"
                rel="noopener noreferrer"
                class="underline hover:text-[#6F360E]"
              >
                Instagram (@kansogoods_)
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</Layout>
