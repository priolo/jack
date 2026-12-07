import { render } from "@testing-library/react"
import type { ReactNode } from "react"
import { describe, expect, it, vi } from "vitest"
import VTable from "./VTable"

vi.mock("react-virtuoso", async () => {
	const React = await import("react")
	return {
		Virtuoso: ({
			data,
			itemContent,
		}: {
			data: any[]
			itemContent: (index: number, item: any) => ReactNode
		}) => React.createElement(
			React.Fragment,
			null,
			...data.map((item, index) => React.createElement(
				React.Fragment,
				{ key: index },
				itemContent(index, item),
			)),
		),
	}
})

vi.mock("../buttons/CopyButton", () => ({ default: () => null }))
vi.mock("./VHeader", () => ({ default: () => null }))

describe("VTable", () => {
	it("applies a prop's custom class to its cell for matching items", () => {
		const { container } = render(
			<VTable
				items={[
					{ name: "deleted", size: 10, deleted: true },
					{ name: "active", size: 20, deleted: false },
				]}
				props={[{
					label: "SIZE",
					getShow: item => String(item.size),
					getClassName: item => item.deleted ? "color-fg" : "",
				}]}
				propMain={{ getValue: item => item.name }}
				getId={item => item.name}
			/>,
		)

		const classedCells = container.querySelectorAll(".color-fg")
		expect(classedCells).toHaveLength(1)
		expect(classedCells[0].textContent).toBe("10")
	})

	it("renders when no main property is supplied", () => {
		expect(() => render(
			<VTable
				items={[{ name: "item" }]}
				props={[]}
				getId={item => item.name}
			/>,
		)).not.toThrow()
	})
})
